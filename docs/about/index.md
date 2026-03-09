---
icon: material/information-outline
---

# About StrataRouter

**Production-Grade Semantic Routing at Scale**

StrataRouter is a high-performance semantic routing engine, delivering **&lt;10ms P99 latency** and **95.4% accuracy** for production AI systems. Built from the ground up in Rust with Python bindings, it's designed for enterprises that demand performance, reliability, and scalability.

---

## Overview

StrataRouter solves the critical challenge of routing user queries to the right LLM, agent, or tool in multi-model AI systems. Unlike traditional approaches that sacrifice speed for accuracy or vice versa, StrataRouter delivers both through:

- **HNSW Vector Index** — Sub-millisecond O(log N) similarity search
- **Hybrid Scoring** — Semantic + keyword + rule-based matching with calibration
- **Semantic Caching** — Intelligent cache invalidation for cost reduction
- **Production Runtime** — Retry logic, fallbacks, observability

---

## Key Features

<div class="sr-feature-grid">

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-bolt"></i></div>
  <div class="sr-feature-card__title">Lightning Performance</div>
  <div class="sr-feature-card__desc">&lt;10ms P99 latency · 10K+ req/s throughput · ~64MB memory per 1K routes · SIMD AVX2 acceleration</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-gauge-high"></i></div>
  <div class="sr-feature-card__title">Production Ready</div>
  <div class="sr-feature-card__desc">Semantic caching · Batch processing · Exponential backoff retry · Circuit breakers · OpenTelemetry</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-building"></i></div>
  <div class="sr-feature-card__title">Enterprise Grade</div>
  <div class="sr-feature-card__desc">Multi-tenancy · OAuth/API Keys · RBAC · Audit trails · Raft consensus · High availability</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-puzzle-piece"></i></div>
  <div class="sr-feature-card__title">Framework Agnostic</div>
  <div class="sr-feature-card__desc">LangChain · LangGraph · CrewAI · AutoGen · OpenAI · Anthropic · Google and any custom provider</div>
</div>

</div>

---

## Architecture

StrataRouter uses a **two-layer architecture**:

1. **Core Engine** (Rust) — Lightning-fast routing decisions
2. **Runtime System** (Rust) — Production execution with caching, batching, observability

```mermaid
graph LR
    A[Application] --> B[Core Engine]
    B --> C[HNSW Index]
    B --> D[Hybrid Scorer]
    B --> E[Runtime System]
    E --> F[Cache Layer]
    E --> G[Provider Clients]
    E --> H[Observability]
```

This separation enables sub-millisecond routing in the Core and production features in the Runtime without slowing routing decisions.

---

## Use Cases

### AI Agent Orchestration

Route queries to specialized agents based on intent.

```python
router.add_route(Route("billing", "Handle payments and invoices"))
router.add_route(Route("support", "Technical troubleshooting"))
router.add_route(Route("sales", "Product inquiries"))
```

### Multi-Model LLM Systems

Direct queries to the optimal model based on complexity.

```python
router.add_route(Route("gpt4", "Complex reasoning tasks"))
router.add_route(Route("gpt3.5", "Simple Q&A"))
router.add_route(Route("local", "Privacy-sensitive queries"))
```

### RAG Pipeline Optimization

Select the best retrieval strategy dynamically.

```python
router.add_route(Route("semantic", "Conceptual queries"))
router.add_route(Route("keyword", "Specific term searches"))
router.add_route(Route("hybrid", "Mixed intent"))
```

---

## Why StrataRouter?

| Feature | StrataRouter | semantic-router | llamaindex |
|---------|:------------:|:---------------:|:----------:|
| **P99 Latency** | &lt;10ms | 178ms | 245ms |
| **Throughput** | 10K+ req/s | 450 req/s | 380 req/s |
| **Memory** | ~64MB | 2.1GB | 3.2GB |
| **Accuracy** | 95.4% | 84.7% | 82.3% |
| **Semantic Cache** | Yes | No | No |
| **Batch Processing** | Yes | No | No |
| **Observability** | Yes | No | No |
| **Multi-Tenancy** | Yes | No | No |

---

## Getting Started

```bash
pip install stratarouter
```

```python
from stratarouter import Router, Route

router = Router(dimension=384, threshold=0.5)
router.add_route(Route("billing", "Payment and invoice questions"))
router.add_route(Route("support", "Technical issues and bugs"))

embeddings = get_embeddings([r.description for r in router.routes])
router.build_index(embeddings)

result = router.route("I need my invoice", get_embedding("I need my invoice"))
print(f"Route: {result.route_id}, Confidence: {result.confidence}")
```

---

## Learn More

<div class="sr-card-grid">

<a class="sr-link-card" href="../getting-started/index.md">
  <div class="sr-link-card__title">Get Started</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Installation, quickstart, and first router guide.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="benchmarks.md">
  <div class="sr-link-card__title">Benchmarks</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Detailed performance comparisons and methodology.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="architecture.md">
  <div class="sr-link-card__title">Architecture</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Deep dive into the Core and Runtime design.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="../enterprise/index.md">
  <div class="sr-link-card__title">Enterprise</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Security, compliance, multi-tenancy, and dedicated support.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>

---

## Community & Support

- [Discord](https://discord.gg/stratarouter) — Chat with the community
- [GitHub Issues](https://github.com/agentdyne9/stratarouter/issues) — Report bugs
- [Discussions](https://github.com/agentdyne9/stratarouter/discussions) — Ask questions
- [Enterprise Support](mailto:enterprise@stratarouter.dev) — Dedicated help

---

## License

**Business Source License (BSL) 1.1**

- Free for development and testing
- Free for companies under $5M annual revenue
- Production use requires commercial license above $5M revenue
- Converts to Apache 2.0 after 4 years

**Commercial Licensing:** support@stratarouter.com

---

<div style="text-align: center; margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--md-default-fg-color--lightest);">
  <p style="font-size: 0.875rem; color: var(--md-default-fg-color--light);">
    &copy; 2024–2026 Inteleion Labs Pvt Ltd. Licensed under BSL 1.1.
  </p>
</div>
