# Architecture Overview

## System Architecture

StrataRouter consists of two tightly integrated layers that work together to provide production-grade semantic routing at scale.

```mermaid
graph TB
    subgraph "Application Layer"
        A[Python/Rust Application]
    end
    
    subgraph "StrataRouter Core"
        B[Router Engine]
        C[HNSW Index]
        D[Hybrid Scorer]
        E[Calibrator]
    end
    
    subgraph "StrataRouter Runtime"
        F[Execution Engine]
        G[Cache Layer]
        H[Batch Coordinator]
        I[State Manager]
        J[Provider Clients]
    end
    
    subgraph "Infrastructure"
        K[(PostgreSQL)]
        L[Redis Cache]
        M[Prometheus]
        N[OpenTelemetry]
    end
    
    subgraph "LLM Providers"
        O[OpenAI]
        P[Anthropic]
        Q[Google]
        R[Local Models]
    end
    
    A --> B
    B --> C
    B --> D
    D --> E
    B --> F
    F --> G
    F --> H
    F --> I
    F --> J
    J --> O
    J --> P
    J --> Q
    J --> R
    F --> K
    G --> L
    F --> M
    F --> N
```

## Core Layer

The **Core Layer** is written in pure Rust for maximum performance and safety. It handles the semantic routing decision process.

### Components

#### 1. Router Engine
**Purpose**: Orchestrates the routing decision pipeline  
**Performance**: <1ms per decision  
**Key Features**:
- Thread-safe route management
- Dynamic configuration updates
- Telemetry integration

#### 2. HNSW Index
**Purpose**: Fast approximate nearest neighbor search  
**Algorithm**: Hierarchical Navigable Small World  
**Complexity**: O(log N) search, O(N log N) construction  
**Key Features**:
- 99.5% recall @ 10
- Configurable M (connections per layer) and ef (search depth)
- Lock-free concurrent reads

**Technical Details**:
```rust
pub struct HnswIndex {
    dimension: usize,
    M: usize,              // Max connections per layer
    M0: usize,             // Max connections at layer 0
    ef_construction: usize, // Construction beam width
    ef_search: usize,      // Search beam width
    ml: f32,               // Layer multiplier
    level_multiplier: f32, // Random level selection
}
```

#### 3. Hybrid Scorer
**Purpose**: Combine multiple signals for routing decisions  
**Approach**: Weighted fusion of semantic, keyword, and rule-based scores

**Scoring Formula**:
```
score = α·semantic_similarity + β·keyword_match + γ·rule_score
```

Where:
- `α` = 0.6 (semantic weight)
- `β` = 0.3 (keyword weight)  
- `γ` = 0.1 (rule weight)

**Optimization**: Weights adapt based on historical accuracy

#### 4. Confidence Calibrator
**Purpose**: Convert raw scores to calibrated probabilities  
**Method**: Isotonic regression  
**Metric**: Expected Calibration Error (ECE) < 0.03

**Calibration Process**:
1. Collect (score, outcome) pairs from production traffic
2. Fit isotonic regression: `calibrated_prob = f(raw_score)`
3. Update calibration function periodically
4. Apply calibration at inference time

### Performance Characteristics

| Operation | Latency | Throughput | Memory |
|-----------|---------|------------|---------|
| Route Decision | 0.8-1.2ms | 20K/s | 32MB |
| Index Build | 10-50ms | - | 48MB |
| Index Search | 0.3-0.5ms | 50K/s | - |
| Score Computation | 0.2-0.4ms | 100K/s | - |

### Thread Safety

All Core operations are thread-safe:
- **Router**: `Send + Sync`, uses RwLock for route updates
- **HNSW Index**: Lock-free reads, synchronized writes
- **Scorer**: Stateless, fully concurrent
- **Calibrator**: Read-heavy, periodic updates

## Runtime Layer

The **Runtime Layer** adds production features on top of Core routing. Written in Rust with Python bindings.

### Components

#### 1. Execution Engine
**Purpose**: Execute routing decisions with isolation and retry logic  
**Features**:
- Process isolation via sandboxing
- Automatic retries with exponential backoff
- Circuit breakers for failing providers
- Timeout management

**Execution Flow**:
```mermaid
sequenceDiagram
    participant Client
    participant Engine
    participant Sandbox
    participant Provider
    
    Client->>Engine: Execute request
    Engine->>Sandbox: Isolate execution
    Sandbox->>Provider: Call LLM
    Provider-->>Sandbox: Response
    Sandbox-->>Engine: Result
    Engine-->>Client: Return result
    
    Note over Engine,Provider: Retry on failure
    Note over Engine,Provider: Cache on success
```

#### 2. Cache Layer
**Purpose**: Semantic caching to reduce redundant computations  
**Type**: Write-through with LRU eviction  
**Hit Rate**: 85%+ in production workloads

**Cache Key**: `(workflow_id, step_id, semantic_hash(input))`

**Similarity Matching**:
```python
# Exact match (fast path)
if exact_match_exists:
    return cached_result

# Fuzzy match (semantic)
similar_entries = cache.find_similar(
    embedding=input_embedding,
    threshold=0.95
)
if similar_entries:
    return similar_entries[0].result
```

**Invalidation Strategies**:
- TTL-based (default: 1 hour)
- Workflow version change
- Manual invalidation
- LRU eviction when full

#### 3. Batch Coordinator
**Purpose**: Deduplicate and batch similar requests  
**Throughput Gain**: 3-5x for bursty workloads

**Deduplication**:
```python
batch = {
    "unique_requests": [req1, req2],  # Deduplicated
    "index_map": {0: [0, 2], 1: [1, 3]}  # Original positions
}
```

**Processing**:
1. Collect requests over window (default: 50ms)
2. Deduplicate by semantic similarity
3. Process unique requests in parallel
4. Map results back to original order

#### 4. State Manager
**Purpose**: Persistent state with crash recovery  
**Storage**: PostgreSQL with automatic snapshots

**State Model**:
```rust
pub struct ExecutionState {
    pub execution_id: String,
    pub workflow_id: String,
    pub status: ExecutionStatus,
    pub current_step: usize,
    pub state_data: serde_json::Value,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}
```

**Recovery**:
- Automatic snapshots at each step
- Rollback to last checkpoint on failure
- Replay from checkpoint to current state

#### 5. Provider Clients
**Purpose**: Abstract LLM provider APIs with unified interface  
**Supported**: OpenAI, Anthropic, Google, Cohere, Local models

**Client Interface**:
```rust
#[async_trait]
pub trait LLMClient: Send + Sync {
    async fn complete(&self, request: CompletionRequest) 
        -> Result<CompletionResponse>;
    async fn embed(&self, texts: Vec<String>) 
        -> Result<Vec<Vec<f32>>>;
}
```

**Features per Client**:
- Automatic retries with backoff
- Rate limiting (token bucket)
- Cost tracking
- Streaming support
- Error standardization

## Data Flow

### Synchronous Routing

```mermaid
sequenceDiagram
    participant App as Application
    participant Core as Core Router
    participant Index as HNSW Index
    participant Scorer as Hybrid Scorer
    
    App->>Core: route(query, embedding)
    Core->>Index: search(embedding, k=10)
    Index-->>Core: candidates[]
    Core->>Scorer: score(query, candidates)
    Scorer-->>Core: scores[]
    Core-->>App: RouteResult
```

**Latency Breakdown**:
- Embedding lookup: 0.1ms
- Index search: 0.4ms
- Scoring: 0.3ms
- Overhead: 0.2ms
- **Total: ~1ms**

### Asynchronous Execution

```mermaid
sequenceDiagram
    participant App as Application
    participant Runtime as Runtime Engine
    participant Cache as Cache Layer
    participant Provider as LLM Provider
    
    App->>Runtime: execute_async(workflow)
    Runtime->>Cache: check_cache(input)
    
    alt Cache Hit
        Cache-->>Runtime: cached_result
        Runtime-->>App: Result (fast path)
    else Cache Miss
        Runtime->>Provider: call_llm(request)
        Provider-->>Runtime: response
        Runtime->>Cache: store(input, response)
        Runtime-->>App: Result
    end
```

## Scalability

### Vertical Scaling
- **CPU**: Linear scaling up to physical cores
- **Memory**: 64MB base + 32MB per 1K routes
- **Throughput**: 20K req/s per core

### Horizontal Scaling
- **Stateless Routing**: Core layer fully stateless
- **Shared State**: PostgreSQL for persistence
- **Distributed Cache**: Redis for cross-node caching
- **Load Balancing**: Round-robin or least-connections

### Recommended Deployment

#### Small (< 1M requests/day)
- 2 vCPU, 4GB RAM
- Single instance
- Local cache
- Throughput: ~50K req/hour

#### Medium (1-10M requests/day)
- 4 vCPU, 8GB RAM per instance
- 2-3 instances behind load balancer
- Redis for distributed cache
- PostgreSQL for state
- Throughput: ~500K req/hour

#### Large (> 10M requests/day)
- 8 vCPU, 16GB RAM per instance
- 5+ instances, auto-scaling
- Redis Cluster
- PostgreSQL with read replicas
- Prometheus + Grafana for monitoring
- Throughput: 5M+ req/hour

## Observability

### Metrics (Prometheus)
```
# Routing decisions
stratarouter_route_decisions_total{route_id, status}
stratarouter_route_latency_seconds{route_id}
stratarouter_route_confidence{route_id}

# Cache performance
stratarouter_cache_hits_total{workflow_id}
stratarouter_cache_misses_total{workflow_id}
stratarouter_cache_hit_rate{workflow_id}

# Execution
stratarouter_execution_duration_seconds{workflow_id}
stratarouter_execution_status{workflow_id, status}
```

### Traces (OpenTelemetry)
Full distributed tracing from query to response:
- Core routing span
- Index search span
- Provider call span
- Cache lookup span

### Logs (Structured JSON)
```json
{
  "timestamp": "2026-01-10T10:30:45.123Z",
  "level": "info",
  "message": "Route decision completed",
  "route_id": "support",
  "confidence": 0.94,
  "latency_ms": 1.2,
  "trace_id": "abc123"
}
```

## Security

### Core Layer
- Memory-safe Rust (no buffer overflows)
- Input validation on all APIs
- No unsafe code except audited SIMD

### Runtime Layer
- Process isolation via sandboxing
- Secret management (API keys in vault)
- TLS for all network communication
- Input sanitization before LLM calls

### Data Protection
- Encryption at rest (database)
- Encryption in transit (TLS 1.3)
- PII detection and redaction
- Audit logging for compliance

## Next Steps

- [Core Engine Deep Dive](../core/architecture.md)
- [Runtime System Details](../runtime/architecture.md)
- [Performance Tuning](../guides/production/tuning.md)
- [Deployment Guide](../guides/production/deployment.md)
