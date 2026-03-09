---
icon: material/star-shooting-outline
---

# Why StrataRouter?

## The Problem with Traditional Routing

Modern AI applications face a critical challenge: **routing queries to the right model or agent** efficiently and accurately. Traditional approaches fall short:

### Common Pain Points

- **High Latency** — Existing solutions take 100–200ms per routing decision
- **Poor Accuracy** — Semantic routers achieve only 80–85% accuracy
- **Memory Bloat** — 2–3GB memory footprint for production workloads
- **No Production Features** — Lack of caching, batching, observability
- **Vendor Lock-in** — Tied to specific LLM providers or frameworks

---

## The StrataRouter Solution

StrataRouter is a production-grade semantic routing platform built from the ground up to exceed enterprise standards.

### Core Design Principles

**Speed First** — Sub-10ms P99 latency through SIMD optimization, zero-copy operations, and HNSW index for O(log N) nearest neighbor search.

**Accuracy Matters** — 95.4% routing accuracy through hybrid scoring, confidence calibration using isotonic regression, and multi-signal fusion: semantic + keyword + rule-based.

**Production Ready** — Semantic caching with 85%+ hit rate, intelligent batch processing and deduplication, and full observability: metrics, traces, logs.

**Framework Agnostic** — Works with LangChain, LangGraph, CrewAI, AutoGen, and any LLM provider through clean Python and Rust APIs.

---

## Architecture at a Glance

```mermaid
graph LR
    A[User Query] --> B[Core Router]
    B --> C{Route Decision}
    C --> D[Runtime Executor]
    D --> E[Provider Clients]
    E --> F[LLM/Agent]
    F --> G[Response]
    
    H[Cache Layer] -.-> B
    I[Policy Engine] -.-> D
    J[Metrics] -.-> D
```

### Two-Layer Design

**Core Layer** (Rust) — Lightning-fast semantic matching, HNSW vector index, hybrid scoring algorithm, sub-millisecond decisions.

**Runtime Layer** (Rust + Python) — Execution engine with isolation, provider client management, caching and batch coordination, state management and recovery.

---

## Key Differentiators

### Performance

| Metric | StrataRouter | semantic-router | llamaindex | Improvement |
|--------|:------------:|:---------------:|:----------:|:-----------:|
| P99 Latency | **8.7ms** | 178ms | 245ms | **20–28x faster** |
| Throughput | **18K req/s** | 450 req/s | 380 req/s | **40–47x higher** |
| Memory | **64MB** | 2.1GB | 3.2GB | **33–50x less** |
| Accuracy | **95.4%** | 84.7% | 82.3% | **+10–13 pts** |

### Production Features

- Semantic caching — fuzzy matching on embeddings, 85%+ hit rate
- Batch processing — auto-deduplication and coordination
- State management — persistent snapshots and crash recovery
- Observability — Prometheus metrics, OpenTelemetry traces
- Rate limiting — token bucket and quota enforcement
- Retry logic — exponential backoff with circuit breakers

### Enterprise Capabilities

- Security and compliance — HIPAA, GDPR, SOC 2 ready
- Multi-tenancy — isolated workspaces with resource limits
- Governance — audit trails and policy enforcement
- Cost control — budget tracking and optimization
- High availability — active-active deployment support

---

## Use Cases

### AI Agent Orchestration

Route user queries to specialized agents based on intent and context.

```python
router.add_route("billing", description="Payment and invoice questions")
router.add_route("technical", description="Product bugs and errors")
router.add_route("sales", description="Pricing and feature inquiries")

result = router.route("My payment failed yesterday")
# Routed to "billing" agent with 94% confidence
```

### Multi-Model LLM Systems

Direct queries to the optimal model based on complexity and cost.

```python
router.add_route("gpt4", description="Complex reasoning tasks")
router.add_route("gpt3.5", description="Simple Q&A and summaries")
router.add_route("local", description="Privacy-sensitive queries")
```

### RAG Pipeline Optimization

Select the best retrieval strategy dynamically.

```python
router.add_route("semantic", description="Conceptual queries")
router.add_route("keyword", description="Specific terms and names")
router.add_route("hybrid", description="Mixed intent queries")
```

---

## Technical Highlights

**HNSW Index** — Hierarchical Navigable Small World graph for O(log N) ANN search. Achieves 99.5% recall@10 with 10× lower latency than brute force.

**Hybrid Scoring** — `final_score = w1·semantic_sim + w2·keyword_match + w3·rule_score`. Adaptive weights learned from routing history.

**Confidence Calibration** — Isotonic regression maps raw scores to calibrated probabilities. Expected Calibration Error (ECE) &lt; 0.03.

**SIMD Optimization** — AVX2 vectorization for dot products and distance calculations. Processes 8 floats per instruction for 10× speedup.

---

## Migration Path

### From semantic-router

```python
# Before
from semantic_router import SemanticRouter
router = SemanticRouter()

# After — drop-in replacement
from stratarouter import Router
router = Router()
```

### From llamaindex

```python
# Before
from llama_index import SelectorRouter
router = SelectorRouter()

# After
from stratarouter import Router
router = Router()
```

See [Migration Guide](../enterprise/migration.md) for detailed steps.

---

## Getting Started

```bash
pip install stratarouter
```

```python
from stratarouter import Router, Route

router = Router()
router.add(Route("support", keywords=["bug", "error"]))
router.build_index()

result = router.route("I found a bug")
print(result.route_id)  # "support"
```

---

## Next Steps

<div class="sr-card-grid">

<a class="sr-link-card" href="../getting-started/quickstart.md">
  <div class="sr-link-card__title">5-Minute Tutorial</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Get hands-on with your first semantic router.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="architecture.md">
  <div class="sr-link-card__title">Architecture</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Understand the Core and Runtime internals.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="../guides/production/deployment.md">
  <div class="sr-link-card__title">Production Deployment</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Docker, Kubernetes, and cloud deployment guides.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="../enterprise/overview.md">
  <div class="sr-link-card__title">Enterprise Features</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Multi-tenancy, compliance, governance, and support.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>

---

**Built for engineers, trusted by enterprises.**
