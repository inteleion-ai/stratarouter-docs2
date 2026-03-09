---
icon: material/book-open-outline
---

# API Reference

Complete API documentation for StrataRouter Core and Runtime.

---

## Reference Sections

<div class="sr-feature-grid">

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-brands fa-python"></i></div>
  <div class="sr-feature-card__title">Python SDK</div>
  <div class="sr-feature-card__desc">Complete Python API reference for Router, Route, RouteResult, and RuntimeConfig.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-brands fa-rust"></i></div>
  <div class="sr-feature-card__title">Rust Crate</div>
  <div class="sr-feature-card__desc">Native Rust API reference for stratarouter-core and stratarouter-runtime crates.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-tower-broadcast"></i></div>
  <div class="sr-feature-card__title">REST API</div>
  <div class="sr-feature-card__desc">HTTP REST endpoints for language-agnostic integration with any application.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-network-wired"></i></div>
  <div class="sr-feature-card__title">gRPC API</div>
  <div class="sr-feature-card__desc">High-performance binary protocol for low-latency service-to-service communication.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-terminal"></i></div>
  <div class="sr-feature-card__title">CLI Reference</div>
  <div class="sr-feature-card__desc">Command-line interface for managing routes, running diagnostics, and deployments.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-sliders"></i></div>
  <div class="sr-feature-card__title">Configuration</div>
  <div class="sr-feature-card__desc">Full YAML and environment variable configuration reference with all options explained.</div>
</div>

</div>

---

## Quick Links

<div class="sr-card-grid">

<a class="sr-link-card" href="python-sdk.md">
  <div class="sr-link-card__title">Python SDK</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Complete Python API reference for all classes and methods.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="rust-crate.md">
  <div class="sr-link-card__title">Rust Crate</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Native Rust crate documentation with full type signatures.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="rest-api.md">
  <div class="sr-link-card__title">REST API</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">OpenAPI-documented HTTP endpoints for routing and management.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="cli.md">
  <div class="sr-link-card__title">CLI Reference</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">All `stratarouter` CLI commands, flags, and examples.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="errors.md">
  <div class="sr-link-card__title">Error Codes</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Complete error code reference with causes and resolution steps.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="changelog.md">
  <div class="sr-link-card__title">Changelog</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Version history, breaking changes, and migration guides.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>

---

## API Overview

### Core API

The Core API provides fast, accurate semantic routing decisions.

```python
from stratarouter import Router, Route

router = Router(dimension=384)
router.add_route(Route("billing"))
router.build_index(embeddings)
result = router.route(query, embedding)
```

**Key Classes:** `Router` · `Route` · `RouteResult` · `RouterConfig`

### Runtime API

The Runtime API provides production execution with caching, batching, and observability.

```python
from stratarouter_runtime import CoreRuntimeBridge, RuntimeConfig

config = RuntimeConfig(cache_enabled=True, batch_enabled=True)
bridge = CoreRuntimeBridge(config)
result = await bridge.execute(decision, context)
```

**Key Classes:** `CoreRuntimeBridge` · `RuntimeConfig` · `ExecutionResult` · `LLMClientRegistry`

---

## API Stability

| API | Status | Notes |
|-----|--------|-------|
| **Core Python API** | Stable | Production-ready, semver guaranteed |
| **Core Rust API** | Stable | Production-ready, semver guaranteed |
| **Runtime Python API** | Beta | Minor breaking changes possible |
| **REST API** | Beta | Versioned via `/v1/` prefix |
| **gRPC API** | Alpha | Schema may change in upcoming releases |

---

## Version Information

**Current Version:** 0.3.0 (January 2026)

See [Changelog](changelog.md) for the full version history and migration guides.

---

## Support

- [GitHub Issues](https://github.com/stratarouter/stratarouter/issues)
- [Discord Community](https://discord.gg/stratarouter)
- [Documentation](../index.md)
