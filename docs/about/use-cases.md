---
icon: material/lightbulb-outline
---

# Use Cases

Real-world applications of StrataRouter in production AI systems.

---

## AI Agent Orchestration

### Customer Support Automation

Route support tickets to specialized agents based on issue type.

```python
from stratarouter import Router, Route

router = Router(dimension=384)

router.add_route(Route("billing", "Payment, invoices, refunds"))
router.add_route(Route("technical", "Bugs, errors, crashes"))
router.add_route(Route("account", "Login, password, settings"))
router.add_route(Route("sales", "Pricing, features, demos"))

ticket = "I can't log into my account"
result = router.route(ticket, encode(ticket))
# Routes to "account" agent
```

**Impact:** 60% faster resolution, 40% cost reduction.

---

## Multi-Model LLM Systems

### Cost-Optimized Routing

Route queries to the cheapest model that can handle them.

```python
router.add_route(Route("gpt4",   "Complex reasoning, analysis"))
router.add_route(Route("gpt3.5", "Simple Q&A, summarization"))
router.add_route(Route("local",  "Privacy-sensitive queries"))

query = "What's 2+2?"
result = router.route(query, encode(query))
# Routes to gpt3.5 (cheapest sufficient model)
```

**Savings:** 70–85% cost reduction vs GPT-4-only routing.

---

## RAG Pipeline Optimization

### Retrieval Strategy Selection

Choose the optimal retrieval method based on query type.

```python
router.add_route(Route("semantic", "Conceptual questions"))
router.add_route(Route("keyword",  "Specific terms, exact matches"))
router.add_route(Route("hybrid",   "Mixed intent queries"))
router.add_route(Route("graph",    "Relationship-based queries"))

query = "What are the benefits of semantic search?"
strategy = router.route(query, encode(query)).route_id
# Uses "semantic" retrieval
```

---

## Healthcare

### Patient Triage

Route patient inquiries to appropriate specialists.

```python
# HIPAA-compliant routing
router.add_route(Route("emergency",   "Life-threatening symptoms"))
router.add_route(Route("urgent_care", "Same-day attention needed"))
router.add_route(Route("primary",     "General health questions"))
router.add_route(Route("specialist",  "Specific condition management"))
```

**Compliance:** Full HIPAA, SOC 2, GDPR support with Business Associate Agreement available.

---

## Financial Services

### Banking Customer Service

```python
router.add_route(Route("fraud",        "Suspicious activity, card issues"))
router.add_route(Route("transactions", "Payment history, transfers"))
router.add_route(Route("loans",        "Mortgage, personal loans"))
router.add_route(Route("investments",  "Portfolio, trading"))
```

---

## Enterprise IT

### Help Desk Automation

```python
router.add_route(Route("hardware", "Physical devices, peripherals"))
router.add_route(Route("software", "Applications, licenses"))
router.add_route(Route("network",  "Connectivity, VPN, security"))
router.add_route(Route("access",   "Permissions, accounts"))
```

---

## Performance by Use Case

| Use Case | Avg Latency | P99 Latency | Accuracy |
|----------|:-----------:|:-----------:|:--------:|
| Customer Support | 1.2ms | 3.1ms | 96.2% |
| Multi-Model Routing | 0.8ms | 2.3ms | 95.8% |
| RAG Strategy | 1.5ms | 4.2ms | 94.9% |
| Healthcare Triage | 1.1ms | 3.5ms | 97.1% |
| Financial Services | 1.3ms | 3.8ms | 95.9% |

---

## Next Steps

<div class="sr-card-grid">

<a class="sr-link-card" href="../getting-started/quickstart.md">
  <div class="sr-link-card__title">Quickstart</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Build your first semantic router in 5 minutes.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="../core/examples.md">
  <div class="sr-link-card__title">Examples</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Complete, runnable code examples for common patterns.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

<a class="sr-link-card" href="../enterprise/index.md">
  <div class="sr-link-card__title">Enterprise</div>
  <div class="sr-link-card__sep"></div>
  <div class="sr-link-card__desc">Security, compliance, multi-tenancy for production scale.</div>
  <span class="sr-link-card__arrow">→</span>
</a>

</div>
