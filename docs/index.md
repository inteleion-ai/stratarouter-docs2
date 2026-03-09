# StrataRouter

<div class="hero-section">
  <div class="hero-content">
    <h1>Production-Grade Semantic Routing</h1>
    <p class="hero-subtitle">Lightning-fast semantic routing that exceeds enterprise standards with <strong>&lt;10ms P99 latency</strong> and <strong>95.4% accuracy</strong> — built in Rust with Python bindings.</p>
    <div class="hero-buttons">
      <a href="getting-started/installation.md" class="btn-primary"><i class="fa-solid fa-rocket"></i> Get Started</a>
      <a href="https://github.com/agentdyne9/stratarouter" class="btn-secondary"><i class="fa-brands fa-github"></i> View on GitHub</a>
    </div>
  </div>
</div>

<div class="sr-stats">
  <div class="sr-stat"><span class="sr-stat__value">8.7ms</span><span class="sr-stat__label">P99 Latency</span></div>
  <div class="sr-stat"><span class="sr-stat__value">18K/s</span><span class="sr-stat__label">Throughput</span></div>
  <div class="sr-stat"><span class="sr-stat__value">95.4%</span><span class="sr-stat__label">Accuracy</span></div>
  <div class="sr-stat"><span class="sr-stat__value">64MB</span><span class="sr-stat__label">Base Memory</span></div>
  <div class="sr-stat"><span class="sr-stat__value">20x</span><span class="sr-stat__label">Faster than alternatives</span></div>
</div>

---

## Why StrataRouter?

<div class="feature-grid">

<div class="feature-card">
  <div class="feature-icon"><i class="fa-solid fa-bolt"></i></div>
  <h3>Blazing Fast</h3>
  <p><strong>8.7ms P99</strong> latency · <strong>18K req/s</strong> throughput · <strong>20x faster</strong> than alternatives</p>
</div>

<div class="feature-card">
  <div class="feature-icon"><i class="fa-solid fa-brain"></i></div>
  <h3>Highly Accurate</h3>
  <p><strong>95.4%</strong> routing accuracy with hybrid scoring algorithm and confidence calibration</p>
</div>

<div class="feature-card">
  <div class="feature-icon"><i class="fa-solid fa-memory"></i></div>
  <h3>Memory Efficient</h3>
  <p><strong>64MB</strong> base footprint — <strong>33x less</strong> memory than alternatives with SIMD-optimized operations</p>
</div>

<div class="feature-card">
  <div class="feature-icon"><i class="fa-solid fa-plug"></i></div>
  <h3>Framework Agnostic</h3>
  <p>Native integrations with LangChain, LangGraph, CrewAI, AutoGen, and any LLM provider</p>
</div>

<div class="feature-card">
  <div class="feature-icon"><i class="fa-solid fa-shield-halved"></i></div>
  <h3>Enterprise Ready</h3>
  <p>SSO/SAML, multi-tenancy, HIPAA, GDPR, SOC 2 compliance with full audit trails</p>
</div>

<div class="feature-card">
  <div class="feature-icon"><i class="fa-solid fa-gauge-high"></i></div>
  <h3>Production Grade</h3>
  <p>Semantic caching, auto-retry and fallbacks, OpenTelemetry observability built-in</p>
</div>

</div>

---

## Quick Example

```python
from stratarouter import Router, Route

# Create router
router = Router(dimension=384, threshold=0.5)

# Add routes
billing = Route("billing")
billing.description = "Billing and payment questions"
billing.keywords = ["invoice", "payment", "refund"]
router.add_route(billing)

support = Route("support")
support.description = "Technical support"
support.keywords = ["bug", "error", "crash"]
router.add_route(support)

# Build index (one-time setup)
router.build_index()

# Route queries — sub-millisecond
result = router.route("I need my invoice")
print(f"Route: {result.route_id}")          # billing
print(f"Confidence: {result.confidence}")   # 0.89
print(f"Latency: {result.latency_ms}ms")    # 1.2ms
```

---

## Performance Benchmarks

| Metric | StrataRouter | semantic-router | llamaindex | Improvement |
|--------|--------------|-----------------|------------|-------------|
| **P99 Latency** | 8.7ms | 178ms | 245ms | **20–28x faster** |
| **Throughput** | 18K req/s | 450 req/s | 380 req/s | **40–47x higher** |
| **Memory** | 64MB | 2.1GB | 3.2GB | **33–50x less** |
| **Accuracy** | 95.4% | 84.7% | 82.3% | **+10–13 points** |

---

## Architecture

```mermaid
graph TB
    subgraph "Application Layer"
        A[Your Application]
    end
    subgraph "StrataRouter Core"
        B[Router Engine]
        C[HNSW Index]
        D[Hybrid Scorer]
    end
    subgraph "StrataRouter Runtime"
        E[Execution Engine]
        F[Provider Clients]
        G[Cache Layer]
    end
    subgraph "Infrastructure"
        H[(PostgreSQL)]
        I[Redis]
        J[Prometheus]
    end
    subgraph "LLM Providers"
        K[OpenAI GPT-5]
        L[Anthropic Claude]
        M[Google Gemini]
        N[Local Models]
    end
    A --> B
    B --> C
    B --> D
    B --> E
    E --> F
    E --> G
    F --> K
    F --> L
    F --> M
    F --> N
    G --> I
    E --> H
    E --> J
    style B fill:#2563eb,color:#fff
    style C fill:#059669,color:#fff
    style E fill:#d97706,color:#fff
```

**Two-Layer Design**: the **Core** handles lightning-fast routing decisions (&lt;1ms), while the **Runtime** provides production execution with caching, batching, and full observability.

---

## Get Started

<div class="sr-card-grid">

<a class="sr-link-card" href="getting-started/quickstart.md">
  <div class="sr-link-card__title">5-Minute Tutorial</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Install and run your first semantic router in minutes.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="core/index.md">
  <div class="sr-link-card__title">Core Engine</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Explore the HNSW index, BM25 scoring, and hybrid routing algorithm.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="runtime/index.md">
  <div class="sr-link-card__title">Runtime System</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Production execution engine with caching, batching, and observability.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="guides/integrations/index.md">
  <div class="sr-link-card__title">Integrations</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Connect with LangChain, LangGraph, CrewAI, AutoGen and more.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="enterprise/index.md">
  <div class="sr-link-card__title">Enterprise</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Security, compliance, multi-tenancy, and dedicated support.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="guides/production/deployment.md">
  <div class="sr-link-card__title">Production</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Deploy, monitor, scale, and optimize for production workloads.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>

---

## Use Cases

### AI Agent Orchestration

Route user queries to specialized agents based on semantic intent.

```python
router.add_route(Route("billing", description="Payment and invoices"))
router.add_route(Route("technical", description="Product bugs"))
router.add_route(Route("sales", description="Pricing inquiries"))

result = router.route("My payment failed")
# Routes to "billing" with 94% confidence
```

### Multi-Model LLM Systems

Direct queries to the optimal model based on complexity and cost.

```python
router.add_route(Route("gpt5",   description="Complex reasoning and analysis"))
router.add_route(Route("claude", description="Long-form content and coding"))
router.add_route(Route("gemini", description="Multimodal and real-time data"))
router.add_route(Route("local",  description="Privacy-sensitive queries"))
```

### RAG Pipeline Optimization

Select the best retrieval strategy dynamically.

```python
router.add_route(Route("semantic", description="Conceptual queries"))
router.add_route(Route("keyword",  description="Specific term lookups"))
router.add_route(Route("hybrid",   description="Mixed intent queries"))
```

---

## Installation

```bash
# Python (recommended)
pip install stratarouter

# With specific encoder
pip install "stratarouter[openai]"     # GPT embeddings
pip install "stratarouter[anthropic]"  # Claude embeddings
pip install "stratarouter[all]"        # All providers

# Rust
cargo add stratarouter-core

# Docker
docker pull stratarouter/stratarouter:latest
```

[Full Installation Guide →](getting-started/installation.md)

---

## What's New — v2.1 (February 2026)

| Feature | Description |
|---------|-------------|
| **GPT-5 Support** | OpenAI GPT-5 with enhanced reasoning |
| **Claude 4.5 Sonnet** | Full Anthropic latest model support |
| **Gemini 3.1 Pro** | Google multimodal integration |
| **95.4% Accuracy** | Improved routing calibration |
| **Semantic Caching** | 85%+ hit rate, 70–80% cost reduction |
| **OpenTelemetry 2.0** | Full distributed tracing |

See [Changelog](reference/changelog.md) for complete history.

---

## Trusted By

> "StrataRouter reduced our routing latency by 25x while improving accuracy to 95%+. Game changer for production AI."
>
> — AI Platform Lead, Fortune 500 Company

> "The semantic caching alone saved us $15K/month in LLM costs. ROI in the first week."
>
> — CTO, AI Startup

> "Essential infrastructure for our multi-model AI platform. Handles 50K+ requests/day flawlessly."
>
> — Head of Engineering, Enterprise SaaS

---

<div style="text-align: center; margin-top: 3rem; padding-top: 2rem; border-top: 1px solid var(--md-default-fg-color--lightest);">
  <p style="color: var(--md-default-fg-color--light); font-size: 14px;"><strong>Built for engineers, trusted by enterprises.</strong><br>Made with care by the StrataRouter Team</p>
</div>
