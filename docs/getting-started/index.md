---
icon: material/rocket-launch
---

# Getting Started

Everything you need to get StrataRouter running — from installation to your first production deployment.

<div class="sr-card-grid">

<a class="sr-link-card" href="installation.md">
  <div class="sr-link-card__title">Installation</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Install via pip, Docker, or build from source.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="quickstart.md">
  <div class="sr-link-card__title">Quickstart</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Build and run your first router in 5 minutes.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="first-router.md">
  <div class="sr-link-card__title">First Router</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Step-by-step tutorial for your first semantic router.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="concepts.md">
  <div class="sr-link-card__title">Core Concepts</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Understand routing, embeddings, and confidence scoring.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="configuration.md">
  <div class="sr-link-card__title">Configuration</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Tune thresholds, scoring weights, and HNSW parameters.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="faq.md">
  <div class="sr-link-card__title">FAQ</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Common questions about installation, usage, and performance.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>

---

## At a Glance

| Property | Value |
|----------|-------|
| **P99 Latency** | Sub-10ms |
| **Accuracy** | 95.4% routing accuracy |
| **Throughput** | 10K+ requests/second |
| **Memory** | ~64MB for 1,000 routes |
| **Language** | Python + Rust core |

---

## Quick Install

```bash
pip install stratarouter
```

## Minimal Example

```python
from stratarouter import Router, Route

router = Router(dimension=384)
router.add_route(Route("billing"))
router.add_route(Route("support"))
router.build_index(embeddings)

result = router.route(query, embedding)
print(result.route_id)    # "billing"
print(result.confidence)  # 0.94
print(result.latency_ms)  # 1.2ms
```

---

## Next Steps

- [Core Engine](../core/index.md) — The Rust-powered routing brain
- [Runtime](../runtime/index.md) — Production execution with caching and batching
- [Integrations](../guides/integrations/index.md) — LangChain, CrewAI, AutoGen and more
