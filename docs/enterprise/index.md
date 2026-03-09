---
icon: material/office-building-outline
---

# Enterprise

Production-grade governance, compliance, and control infrastructure for AI systems at scale.

---

## Key Capabilities

<div class="sr-feature-grid">

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-gavel"></i></div>
  <div class="sr-feature-card__title">Multi-Agent Consensus</div>
  <div class="sr-feature-card__desc">Raft-based quorum voting for distributed AI decisions. Byzantine fault tolerance with complete audit trails.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-scroll"></i></div>
  <div class="sr-feature-card__title">Immutable Audit Logs</div>
  <div class="sr-feature-card__desc">Cryptographically verified, append-only transaction logs with SHA-256 hash chains and tamper detection.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-lock"></i></div>
  <div class="sr-feature-card__title">Policy Engine</div>
  <div class="sr-feature-card__desc">Fine-grained RBAC and ABAC access control. Tool restrictions, cost caps, and time-based policies.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-building"></i></div>
  <div class="sr-feature-card__title">Multi-Tenancy</div>
  <div class="sr-feature-card__desc">Complete tenant isolation with per-tenant quotas, budget caps, model allowlists, and usage tracking.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-shield-halved"></i></div>
  <div class="sr-feature-card__title">Compliance Ready</div>
  <div class="sr-feature-card__desc">SOC 2 Type II, HIPAA, GDPR, and ISO 27001 out of the box. Compliance export and evidence packs included.</div>
</div>

<div class="sr-feature-card">
  <div class="sr-feature-card__icon"><i class="fa-solid fa-fingerprint"></i></div>
  <div class="sr-feature-card__title">Idempotency</div>
  <div class="sr-feature-card__desc">Advanced semantic duplicate detection at scale. Cross-tenant isolation with configurable retention windows.</div>
</div>

</div>

---

## Architecture

```mermaid
graph TB
    subgraph "Application Layer"
        A[AI Agents, LLMs, Workflows]
    end
    subgraph "StrataRouter Enterprise"
        B[Consensus Engine]
        C[Policy Engine]
        D[Transaction Log]
        E[Multi-Tenancy Manager]
        F[Idempotency Manager]
    end
    A --> B & C & D & E & F
    B <--> D
    C <--> E
    F <--> D
```

---

## Quick Start

```toml
# Cargo.toml
[dependencies]
stratarouter-enterprise = { path = "../stratarouter-enterprise" }
tokio = { version = "1.35", features = ["full"] }
```

```rust
use stratarouter_enterprise::*;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let consensus    = ConsensusEngine::new(QuorumConfig::default());
    let tx_log       = TransactionLog::new(TransactionLogConfig::default()).await?;
    let idempotency  = IdempotencyManager::new(IdempotencyConfig::default()).await?;
    let policies     = PolicyEngine::new();
    let tenants      = TenantManager::new();

    // Your enterprise workflow here
    Ok(())
}
```

---

## Core Modules

### [Consensus Engine](consensus.md)

Quorum-based voting for multi-agent decisions with Byzantine fault tolerance. Every decision produces a complete, auditable record.

### [Transaction Log](transaction-log.md)

Append-only, cryptographically hash-chained log. Supports tamper detection, compliance export, and point-in-time replay.

### [Policy Engine](policies.md)

Enforce RBAC, ABAC, tool restrictions, cost limits, and time-based access rules. Policies are evaluated in under 0.3ms.

### [Multi-Tenancy](multi-tenancy.md)

Complete isolation between tenants: separate quotas, budget caps, model allowlists, and real-time usage tracking.

### [Idempotency Manager](idempotency.md)

Semantic-aware duplicate detection across requests. Prevents re-processing of equivalent queries across tenants.

---

## Performance

| Operation | P99 Latency | Throughput |
|-----------|-------------|------------|
| Consensus decision | 2ms | 10,000/sec |
| Transaction log write | 0.1ms | 50,000/sec |
| Idempotency check | 0.5ms | 20,000/sec |
| Policy evaluation | 0.3ms | 30,000/sec |
| Quota enforcement | 0.2ms | 40,000/sec |

---

## Compliance

| Standard | Status |
|---------|--------|
| SOC 2 Type II | Available |
| HIPAA | Available |
| GDPR | Available |
| ISO 27001 | Available |

---

## Use Cases

**Financial Services** — Multi-agent approval for high-value transactions. Consensus-based risk assessment with immutable audit history.

**Healthcare** — HIPAA-compliant multi-physician decision workflows. Role-based access with complete patient data audit trails.

**Enterprise SaaS** — Multi-tenant operations with per-customer isolation, usage-based billing, and budget enforcement.

**Legal & Compliance** — Multi-reviewer document approval, regulatory audit trail generation, and access control enforcement.

---

## Next Steps

<div class="sr-card-grid">

<a class="sr-link-card" href="../getting-started/enterprise.md">
  <div class="sr-link-card__title">Getting Started</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Set up your first enterprise deployment in minutes.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="security.md">
  <div class="sr-link-card__title">Security</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Authentication, encryption, and access control configuration.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="compliance.md">
  <div class="sr-link-card__title">Compliance</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">SOC 2, HIPAA, GDPR, and ISO 27001 configuration guides.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="pricing.md">
  <div class="sr-link-card__title">Pricing</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Enterprise plans, volume pricing, and feature comparison.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="support.md">
  <div class="sr-link-card__title">Support</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">SLA guarantees, dedicated CSM, and priority response.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="multi-tenancy.md">
  <div class="sr-link-card__title">Multi-Tenancy</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Tenant isolation, quotas, billing, and resource management.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>

---

<div style="margin-top: 2rem; padding: 1.5rem; background: var(--sr-teal-bg); border: 1px solid var(--sr-teal-border); border-radius: 8px;">
  <p style="margin: 0; font-size: 0.875rem; color: var(--sr-text);">
    <strong>Need enterprise support?</strong> Contact us at <a href="mailto:enterprise@stratarouter.dev">enterprise@stratarouter.dev</a> or <a href="https://cal.com/stratarouter/enterprise">schedule a call</a>.
  </p>
</div>
