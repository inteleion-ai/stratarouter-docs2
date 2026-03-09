---
icon: material/compare
---

# StrataRouter vs Alternatives

Choosing the right semantic routing solution is critical for your AI application's success. Here's how StrataRouter compares to alternatives.

---

## Quick Comparison

| Feature | **StrataRouter** | semantic-router | llamaindex | Haystack |
|---------|:----------------:|:---------------:|:----------:|:--------:|
| **P99 Latency** | **8.7ms** | 178ms | 245ms | 320ms |
| **Throughput** | **18K req/s** | 450 req/s | 380 req/s | 290 req/s |
| **Memory** | **64MB** | 2.1GB | 3.2GB | 4.1GB |
| **Accuracy** | **95.4%** | 84.7% | 82.3% | 80.1% |
| **Semantic Caching** | Yes | No | Basic | Basic |
| **Batch Processing** | Yes | No | No | No |
| **Multi-Provider** | Yes | Limited | Yes | Yes |
| **Production Ready** | Yes | No | Partial | Partial |
| **Open Source** | MIT | MIT | Apache | Apache |

---

## vs semantic-router

[semantic-router](https://github.com/aurelio-labs/semantic-router) is the most popular Python semantic routing library.

### Performance Comparison

```
Latency (P99):
  semantic-router: ████████████████████  178ms
  StrataRouter:    █                     8.7ms   (20x faster)

Throughput:
  semantic-router: ██                    450 req/s
  StrataRouter:    ████████████████████  18,000 req/s  (40x higher)

Memory:
  semantic-router: ████████████████████  2.1GB
  StrataRouter:    █                     64MB    (33x less)
```

### Why StrataRouter is Faster

1. **Rust implementation** — Zero-overhead abstractions vs Python overhead
2. **HNSW index** — O(log N) ANN search vs brute force O(N)
3. **SIMD optimization** — AVX2 vectorization for distance calculations
4. **Zero-copy operations** — Minimal memory allocations

### StrataRouter Advantages

- Production-grade caching (85%+ hit rate)
- Batch processing with auto-deduplication
- Full observability (metrics, traces, logs)
- Multi-provider support with failover
- State management and recovery
- Hybrid scoring (semantic + keyword + rules)
- Confidence calibration
- Enterprise security and compliance

### semantic-router Strengths

- Simpler API for basic use cases
- Pure Python (easier debugging)
- Extensive documentation
- Large community and mature ecosystem

### Migration Path

```python
# Before (semantic-router)
from semantic_router import SemanticRouter, Route

router = SemanticRouter()
router.add_routes([
    Route("billing", utterances=["invoice", "payment"]),
    Route("support", utterances=["bug", "error"])
])

result = router(query)

# After (StrataRouter) — similar API
from stratarouter import Router, Route

router = Router()
router.add_routes([
    Route("billing", examples=["invoice", "payment"]),
    Route("support", examples=["bug", "error"])
])
router.build_index(embeddings)

result = router.route(query, embedding)
```

**Key differences:** StrataRouter requires pre-computed embeddings (for performance), uses `build_index()` for one-time setup, and returns a structured `RouteResult` with confidence and latency.

See [Migration Guide](../enterprise/migration.md) for complete steps.

---

## vs LlamaIndex Router

[LlamaIndex](https://www.llamaindex.ai/) includes routing capabilities for RAG pipelines.

### When to Use Each

**Use StrataRouter when:** Sub-10ms latency is critical, you need production features (caching, batching, observability), memory efficiency matters, or you want framework independence.

**Use LlamaIndex when:** You're already deep in the LlamaIndex ecosystem and need tight integration with their RAG components, or simple queries (&lt;100 routes) where latency &gt;100ms is acceptable.

### Performance Comparison

| Metric | LlamaIndex | StrataRouter | Gain |
|--------|:----------:|:------------:|:----:|
| P99 Latency | 245ms | 8.7ms | **28× faster** |
| Throughput | 380 req/s | 18K req/s | **47× higher** |
| Memory | 3.2GB | 64MB | **50× less** |
| Accuracy | 82.3% | 95.4% | **+13 pts** |

---

## vs Haystack

[Haystack](https://haystack.deepset.ai/) is a comprehensive NLP framework with routing capabilities.

### Architecture Comparison

**Haystack** — Monolithic framework with tight coupling, built-in pipelines, document-focused, P99 &gt;300ms.

**StrataRouter** — Modular Core + Runtime design, framework-agnostic, query-focused, P99 &lt;10ms.

### Performance

| Metric | Haystack | StrataRouter | Improvement |
|--------|:--------:|:------------:|:-----------:|
| P99 Latency | 320ms | 8.7ms | **37× faster** |
| Throughput | 290 req/s | 18K req/s | **62× higher** |
| Memory | 4.1GB | 64MB | **64× less** |
| Accuracy | 80.1% | 95.4% | **+15 pts** |

---

## vs Custom Solutions

Many teams build custom routing logic. Common pitfalls:

- **Performance** — Brute force similarity is O(N), slow at scale
- **Accuracy** — Simple cosine similarity misses nuances
- **Reliability** — No caching, retry logic, or failover
- **Observability** — Hard to debug production issues
- **Maintenance** — Costly to maintain and improve

StrataRouter gives you proven performance, high accuracy hybrid scoring, production-ready infrastructure, and active development — all without the maintenance burden.

---

## Decision Matrix

### Choose StrataRouter if you need:

- Sub-10ms latency
- High throughput (&gt;1K req/s)
- Memory efficiency
- 95%+ accuracy
- Production features (caching, batching, observability)
- Enterprise security and compliance
- Framework independence

### Consider alternatives if:

- You're already heavily invested in the LlamaIndex or Haystack ecosystem
- You prefer pure Python (semantic-router)
- You have simple use cases (&lt;100 routes, &lt;100 req/s)

---

## ROI Comparison

```python
# Example: 10M requests/month

# With semantic-router (no caching):
10M × $0.002 LLM cost = $20,000/month

# With StrataRouter (85% cache hit rate):
10M × 15% × $0.002 = $3,000/month

# Monthly savings: $17,000  ($204K/year)

# Plus infrastructure savings:
# semantic-router: 16GB RAM × $50/month = $800/month
# StrataRouter:    64MB RAM × $5/month  = $5/month

# Total annual savings: ~$213K
```

---

## Migration Support

We help you migrate from semantic-router, LlamaIndex, Haystack, or custom solutions. See the [Migration Guide](../enterprise/migration.md) for step-by-step instructions.

---

## Try StrataRouter

```bash
pip install stratarouter
```

Still have questions? [Contact us](mailto:sales@stratarouter.dev) or [join Discord](https://discord.gg/stratarouter).

See [Performance Benchmarks](../core/benchmarks.md) for full methodology and reproducible benchmark scripts.
