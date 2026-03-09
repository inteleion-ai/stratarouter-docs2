---
icon: material/server-outline
---

# Production

Deploy, operate, and scale StrataRouter in production environments.

---

## Guides

<div class="sr-card-grid">

<a class="sr-link-card" href="deployment.md">
  <div class="sr-link-card__title">Deployment</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Deploy to Docker, Kubernetes, AWS, GCP, or Azure with ready-to-use manifests.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="configuration.md">
  <div class="sr-link-card__title">Configuration</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Production-grade configuration: timeouts, concurrency, retry policies, and resource limits.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="monitoring.md">
  <div class="sr-link-card__title">Monitoring</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Prometheus dashboards, OpenTelemetry traces, SLO tracking, and alerting setup.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="tuning.md">
  <div class="sr-link-card__title">Performance Tuning</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Optimize HNSW parameters, cache hit rates, and thread pool size for your workload.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="scaling.md">
  <div class="sr-link-card__title">Scaling</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Horizontal and vertical scaling strategies to handle 10K–100K+ requests per second.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="security.md">
  <div class="sr-link-card__title">Security</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">TLS, API key management, network policies, and security hardening best practices.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="high-availability.md">
  <div class="sr-link-card__title">High Availability</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Design for 99.99%+ uptime with active-active deployment, failover, and circuit breakers.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="troubleshooting.md">
  <div class="sr-link-card__title">Troubleshooting</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Common production issues, diagnostic commands, and resolution playbooks.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>

---

## Quick Reference

| Topic | Key Metric |
|-------|-----------|
| **P99 Latency** | &lt; 10ms routing, ~50ms with provider |
| **Throughput** | 18K req/s single node (4 cores) |
| **Cache Hit Rate** | 85%+ in typical production workloads |
| **Uptime Target** | 99.99% with HA deployment |
| **Memory (1K routes)** | ~64MB base footprint |
