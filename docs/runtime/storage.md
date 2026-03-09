# Storage Layer

PostgreSQL-based persistent storage for executions, state, and caching.

## Overview

The Storage module (`src/storage/`) provides a production-grade persistence layer using PostgreSQL for:

- **Execution Records**: Historical routing decisions and results
- **State Snapshots**: Workflow state management
- **Cache Entries**: Semantic cache for responses
- **Metrics Data**: Performance and cost tracking

## Architecture

```
┌───────────────────────────────────────┐
│        Application Layer              │
└─────────────┬─────────────────────────┘
              │
              ▼
┌───────────────────────────────────────┐
│     PostgresStorage Interface         │
│  (postgres.rs, queries.rs)            │
└─────────────┬─────────────────────────┘
              │
              ▼
┌───────────────────────────────────────┐
│       Connection Pool                 │
│         (pool.rs)                     │
└─────────────┬─────────────────────────┘
              │
              ▼
┌───────────────────────────────────────┐
│         PostgreSQL                    │
│  (migrations.rs manages schema)       │
└───────────────────────────────────────┘
```

## PostgreSQL Storage

Main storage interface for all persistence operations:

```rust
use stratarouter_runtime::storage::{PostgresStorage, ExecutionRecord};

// Connect to database
let storage = PostgresStorage::connect("postgresql://localhost/stratarouter").await?;

// Store execution record
storage.store_execution(ExecutionRecord {
    id: "exec_12345".to_string(),
    decision_id: "decision_67890".to_string(),
    plan_id: "plan_456".to_string(),
    tenant_id: "tenant_123".to_string(),
    route_id: "gpt4".to_string(),
    provider: "openai".to_string(),
    model: "gpt-4".to_string(),
    input: "Summarize this text".to_string(),
    output: "Summary: ...".to_string(),
    cost_usd: 0.03,
    latency_ms: 1250,
    tokens_used: 500,
    success: true,
    error: None,
    created_at: Utc::now(),
}).await?;

// Query executions
let executions = storage.query_executions(QueryParams {
    tenant_id: Some("tenant_123".to_string()),
    start_time: Some(Utc::now() - Duration::days(7)),
    end_time: Some(Utc::now()),
    limit: Some(100),
}).await?;
```

### Execution Records

Store historical routing decisions:

```rust
pub struct ExecutionRecord {
    /// Unique execution ID
    pub id: String,
    
    /// Original routing decision ID
    pub decision_id: String,
    
    /// Execution plan ID
    pub plan_id: String,
    
    /// Tenant ID (for multi-tenancy)
    pub tenant_id: String,
    
    /// Route that was selected
    pub route_id: String,
    
    /// Provider used
    pub provider: String,
    
    /// Model used
    pub model: String,
    
    /// Input prompt/query
    pub input: String,
    
    /// Model output/response
    pub output: String,
    
    /// Cost in USD
    pub cost_usd: f64,
    
    /// Latency in milliseconds
    pub latency_ms: u64,
    
    /// Tokens consumed
    pub tokens_used: usize,
    
    /// Success status
    pub success: bool,
    
    /// Error message if failed
    pub error: Option<String>,
    
    /// Timestamp
    pub created_at: DateTime<Utc>,
}
```

### State Records

Manage workflow state persistence:

```rust
pub struct StateRecord {
    /// Unique state ID
    pub id: String,
    
    /// Workflow ID
    pub workflow_id: String,
    
    /// Current step ID
    pub current_step: String,
    
    /// State data (JSON)
    pub state_data: serde_json::Value,
    
    /// Variables
    pub variables: HashMap<String, serde_json::Value>,
    
    /// Execution history
    pub execution_history: Vec<String>,
    
    /// Created timestamp
    pub created_at: DateTime<Utc>,
    
    /// Updated timestamp
    pub updated_at: DateTime<Utc>,
}
```

### Cache Records

Store semantic cache entries:

```rust
pub struct CacheRecord {
    /// Cache key (hash of query embedding)
    pub key: String,
    
    /// Original query
    pub query: String,
    
    /// Cached response
    pub response: String,
    
    /// Route ID that generated this
    pub route_id: String,
    
    /// Provider used
    pub provider: String,
    
    /// Model used
    pub model: String,
    
    /// Cost of original request
    pub original_cost: f64,
    
    /// Hit count
    pub hit_count: usize,
    
    /// Last accessed
    pub last_accessed: DateTime<Utc>,
    
    /// Time to live (seconds)
    pub ttl_seconds: u64,
    
    /// Created timestamp
    pub created_at: DateTime<Utc>,
}
```

### Database Statistics

Monitor database health:

```rust
pub struct DatabaseStats {
    /// Total executions
    pub total_executions: usize,
    
    /// Executions in last 24 hours
    pub executions_24h: usize,
    
    /// Total cost (all time)
    pub total_cost_usd: f64,
    
    /// Cost in last 24 hours
    pub cost_24h_usd: f64,
    
    /// Average latency (ms)
    pub avg_latency_ms: f64,
    
    /// Success rate
    pub success_rate: f64,
    
    /// Total cache entries
    pub total_cache_entries: usize,
    
    /// Cache hit rate
    pub cache_hit_rate: f64,
    
    /// Database size (bytes)
    pub db_size_bytes: usize,
}

// Get statistics
let stats = storage.get_stats().await?;
println!("Total executions: {}", stats.total_executions);
println!("24h cost: ${:.2}", stats.cost_24h_usd);
println!("Success rate: {:.1}%", stats.success_rate * 100.0);
```

## Connection Pool

Efficient database connection management:

```rust
use stratarouter_runtime::storage::pool::ConnectionPool;

let pool = ConnectionPool::new(PoolConfig {
    min_connections: 5,
    max_connections: 20,
    connection_timeout_secs: 30,
    idle_timeout_secs: 600,
    max_lifetime_secs: 3600,
}).await?;

// Get connection from pool
let mut conn = pool.acquire().await?;

// Use connection
sqlx::query("INSERT INTO executions ...")
    .execute(&mut conn)
    .await?;

// Connection automatically returned to pool when dropped
```

### Pool Configuration

```rust
pub struct PoolConfig {
    /// Minimum number of connections
    pub min_connections: u32,
    
    /// Maximum number of connections
    pub max_connections: u32,
    
    /// Connection acquisition timeout
    pub connection_timeout_secs: u64,
    
    /// Idle connection timeout
    pub idle_timeout_secs: u64,
    
    /// Maximum connection lifetime
    pub max_lifetime_secs: u64,
}
```

### Health Checks

Monitor pool health:

```rust
let health = pool.health_check().await?;

println!("Active connections: {}", health.active_connections);
println!("Idle connections: {}", health.idle_connections);
println!("Total connections: {}", health.total_connections);
println!("Wait queue: {}", health.waiting_count);

if health.active_connections > 0.8 * pool.config.max_connections {
    warn!("Connection pool nearly exhausted");
}
```

## Migrations

Automated schema management:

```rust
use stratarouter_runtime::storage::migrations::MigrationManager;

let manager = MigrationManager::new(&pool);

// Run migrations
manager.migrate().await?;

// Check migration status
let status = manager.status().await?;
println!("Current version: {}", status.current_version);
println!("Pending migrations: {}", status.pending_count);

// Rollback if needed
manager.rollback().await?;
```

### Migration Files

Located in `migrations/`:

**001_initial_schema.sql**:
```sql
-- Initial schema for executions table
CREATE TABLE executions (
    id TEXT PRIMARY KEY,
    decision_id TEXT NOT NULL,
    plan_id TEXT NOT NULL,
    tenant_id TEXT NOT NULL,
    route_id TEXT NOT NULL,
    provider TEXT NOT NULL,
    model TEXT NOT NULL,
    input TEXT NOT NULL,
    output TEXT NOT NULL,
    cost_usd DOUBLE PRECISION NOT NULL,
    latency_ms BIGINT NOT NULL,
    tokens_used INTEGER NOT NULL,
    success BOOLEAN NOT NULL,
    error TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE INDEX idx_executions_tenant ON executions(tenant_id);
CREATE INDEX idx_executions_created ON executions(created_at);
CREATE INDEX idx_executions_route ON executions(route_id);
```

**002_add_cache_table.sql**:
```sql
-- Cache table for semantic caching
CREATE TABLE cache_entries (
    key TEXT PRIMARY KEY,
    query TEXT NOT NULL,
    response TEXT NOT NULL,
    route_id TEXT NOT NULL,
    provider TEXT NOT NULL,
    model TEXT NOT NULL,
    original_cost DOUBLE PRECISION NOT NULL,
    hit_count INTEGER NOT NULL DEFAULT 0,
    last_accessed TIMESTAMP WITH TIME ZONE NOT NULL,
    ttl_seconds BIGINT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE INDEX idx_cache_accessed ON cache_entries(last_accessed);
CREATE INDEX idx_cache_created ON cache_entries(created_at);
```

**003_add_indexes.sql**:
```sql
-- Performance indexes
CREATE INDEX idx_executions_success ON executions(success);
CREATE INDEX idx_executions_cost ON executions(cost_usd);
CREATE INDEX idx_executions_latency ON executions(latency_ms);

-- Composite indexes for common queries
CREATE INDEX idx_executions_tenant_created 
    ON executions(tenant_id, created_at DESC);

CREATE INDEX idx_executions_route_success 
    ON executions(route_id, success);
```

## Query Builder

Type-safe query construction:

```rust
use stratarouter_runtime::storage::queries::QueryBuilder;

let query = QueryBuilder::new()
    .table("executions")
    .select(&["id", "route_id", "cost_usd", "created_at"])
    .where_clause("tenant_id = ?", vec!["tenant_123"])
    .where_clause("created_at > ?", vec![start_time])
    .where_clause("success = ?", vec![true])
    .order_by("created_at", "DESC")
    .limit(100)
    .build();

let results = query.execute(&pool).await?;
```

### Advanced Queries

**Aggregate by Route**:
```rust
let query = QueryBuilder::new()
    .table("executions")
    .select(&[
        "route_id",
        "COUNT(*) as count",
        "AVG(cost_usd) as avg_cost",
        "AVG(latency_ms) as avg_latency",
        "SUM(CASE WHEN success THEN 1 ELSE 0 END)::FLOAT / COUNT(*) as success_rate",
    ])
    .where_clause("tenant_id = ?", vec!["tenant_123"])
    .where_clause("created_at > ?", vec![start_time])
    .group_by("route_id")
    .order_by("count", "DESC")
    .build();
```

**Time-Series Analytics**:
```rust
let query = QueryBuilder::new()
    .table("executions")
    .select(&[
        "DATE_TRUNC('hour', created_at) as hour",
        "COUNT(*) as requests",
        "SUM(cost_usd) as total_cost",
        "AVG(latency_ms) as avg_latency",
    ])
    .where_clause("tenant_id = ?", vec!["tenant_123"])
    .where_clause("created_at > NOW() - INTERVAL '24 hours'", vec![])
    .group_by("hour")
    .order_by("hour", "ASC")
    .build();
```

## Complete Example

Production setup with all features:

```rust
use stratarouter_runtime::storage::*;

#[tokio::main]
async fn main() -> Result<()> {
    // 1. Set up connection pool
    let pool = ConnectionPool::new(PoolConfig {
        min_connections: 5,
        max_connections: 20,
        connection_timeout_secs: 30,
        idle_timeout_secs: 600,
        max_lifetime_secs: 3600,
    }).await?;
    
    // 2. Run migrations
    let manager = MigrationManager::new(&pool);
    manager.migrate().await?;
    
    // 3. Create storage interface
    let storage = PostgresStorage::new(pool.clone());
    
    // 4. Store execution
    storage.store_execution(ExecutionRecord {
        id: "exec_12345".to_string(),
        tenant_id: "tenant_123".to_string(),
        // ... other fields
    }).await?;
    
    // 5. Query executions
    let executions = storage.query_executions(QueryParams {
        tenant_id: Some("tenant_123".to_string()),
        start_time: Some(Utc::now() - Duration::days(7)),
        limit: Some(100),
    }).await?;
    
    // 6. Get statistics
    let stats = storage.get_stats().await?;
    println!("Total executions: {}", stats.total_executions);
    println!("Success rate: {:.1}%", stats.success_rate * 100.0);
    
    // 7. Cache management
    storage.store_cache_entry(CacheRecord {
        key: "cache_key_123".to_string(),
        query: "What is the capital of France?".to_string(),
        response: "The capital of France is Paris.".to_string(),
        // ... other fields
    }).await?;
    
    // 8. Health monitoring
    let health = pool.health_check().await?;
    if health.active_connections > 15 {
        warn!("Pool usage high: {}/{}", 
              health.active_connections, 
              pool.config.max_connections);
    }
    
    Ok(())
}
```

## Performance Optimization

### Indexing Strategy

```sql
-- Tenant-based queries (most common)
CREATE INDEX idx_executions_tenant_time 
    ON executions(tenant_id, created_at DESC);

-- Route analytics
CREATE INDEX idx_executions_route_time 
    ON executions(route_id, created_at DESC);

-- Cost analysis
CREATE INDEX idx_executions_cost 
    ON executions(cost_usd DESC);

-- Covering indexes for common queries
CREATE INDEX idx_executions_summary 
    ON executions(tenant_id, route_id, created_at, cost_usd, success)
    INCLUDE (latency_ms, tokens_used);
```

### Connection Pooling

```rust
// Production configuration
let pool_config = PoolConfig {
    min_connections: 10,      // Keep warm connections
    max_connections: 50,      // Allow bursts
    connection_timeout_secs: 5,   // Fast fail
    idle_timeout_secs: 300,   // 5 min idle
    max_lifetime_secs: 1800,  // 30 min max age
};
```

### Query Optimization

```rust
// Batch inserts
let mut tx = pool.begin().await?;

for execution in executions {
    storage.store_execution_tx(&mut tx, execution).await?;
}

tx.commit().await?;

// Prepared statements
let stmt = storage.prepare(
    "SELECT * FROM executions WHERE tenant_id = $1 AND created_at > $2"
).await?;

// Reuse prepared statement
let results = stmt.query(&pool, &[&tenant_id, &start_time]).await?;
```

### Partitioning (Advanced)

For high-volume deployments:

```sql
-- Time-based partitioning
CREATE TABLE executions (
    id TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    -- other columns
) PARTITION BY RANGE (created_at);

-- Monthly partitions
CREATE TABLE executions_2025_01 
    PARTITION OF executions 
    FOR VALUES FROM ('2025-01-01') TO ('2025-02-01');

CREATE TABLE executions_2025_02 
    PARTITION OF executions 
    FOR VALUES FROM ('2025-02-01') TO ('2025-03-01');
```

## Monitoring

Track storage health:

```rust
// Metrics collection
let metrics = storage.collect_metrics().await?;

println!("Query latency P50: {}ms", metrics.query_latency_p50);
println!("Query latency P99: {}ms", metrics.query_latency_p99);
println!("Writes per second: {}", metrics.writes_per_second);
println!("Reads per second: {}", metrics.reads_per_second);
println!("Connection pool utilization: {:.1}%", 
         metrics.pool_utilization * 100.0);
```

## See Also

- [State Management](state.md) - Workflow state persistence
- [Caching](caching.md) - Semantic caching layer
- [Observability](observability.md) - Monitoring and logging
- [Execution Engine](execution-engine.md) - Request execution
