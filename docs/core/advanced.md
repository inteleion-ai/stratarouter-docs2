# Advanced Core Features

Master advanced techniques for StrataRouter Core.

## Custom Scoring

Implement custom scoring algorithms:

```python
from stratarouter import Router, ScoringFunction

class CustomScorer(ScoringFunction):
    def score(self, query: str, route: Route, embedding: list[float]) -> float:
        # Your custom scoring logic
        semantic_score = cosine_similarity(embedding, route.embedding)
        keyword_score = keyword_match(query, route.keywords)
        
        return 0.7 * semantic_score + 0.3 * keyword_score

router = Router(scorer=CustomScorer())
```

## Dynamic Route Management

Update routes without rebuilding:

```python
# Add route to existing index
new_route = Route("escalation")
new_embedding = get_embedding(new_route.description)
router.add_route_to_index(new_route, new_embedding)

# Remove route
router.remove_route("old_route")

# Update route metadata
router.update_route_metadata("billing", {"priority": 10})

# Check index health
stats = router.get_index_stats()
print(f"Routes: {stats['num_routes']}, Avg degree: {stats['avg_degree']}")
```

## Multi-Index Strategies

Use specialized indexes for different domains:

```python
# Domain-specific routers
class MultiDomainRouter:
    def __init__(self):
        self.support_router = Router(dimension=384)
        self.sales_router = Router(dimension=384)
        self.billing_router = Router(dimension=384)
        self.domain_classifier = DomainClassifier()
    
    def route(self, query: str, embedding: list[float]):
        # First-level domain classification
        domain = self.domain_classifier.predict(query)
        
        # Route to specialized router
        if domain == "support":
            return self.support_router.route(query, embedding)
        elif domain == "sales":
            return self.sales_router.route(query, embedding)
        else:
            return self.billing_router.route(query, embedding)

router = MultiDomainRouter()
result = router.route("Need help with billing", embedding)
```

## Ensemble Routing

Combine multiple routing strategies:

```python
from stratarouter import EnsembleRouter

# Create ensemble
ensemble = EnsembleRouter(
    routers=[router_semantic, router_keyword, router_hybrid],
    weights=[0.5, 0.3, 0.2],
    voting_strategy="weighted"
)

# Route with ensemble
result = ensemble.route(query, embedding)
print(f"Ensemble confidence: {result.confidence}")
```

## A/B Testing Framework

Test routing improvements:

```python
from stratarouter import ABTest

# Setup A/B test
test = ABTest(
    control=router_v1,
    treatment=router_v2,
    split_ratio=0.5,
    metrics=["accuracy", "latency", "confidence"]
)

# Route with tracking
result = test.route(query, embedding, user_id="user-123")

# Get results
stats = test.get_statistics()
print(f"Treatment improvement: {stats['treatment_lift']}%")
```

## Performance Optimization

### Batch Routing

```python
# Route multiple queries efficiently
queries = ["query1", "query2", "query3"]
embeddings = [emb1, emb2, emb3]

results = router.route_batch(queries, embeddings)

for query, result in zip(queries, results):
    print(f"{query} → {result.route_id}")
```

### Parallel Processing

```python
from concurrent.futures import ThreadPoolExecutor

def route_query(query, embedding):
    return router.route(query, embedding)

with ThreadPoolExecutor(max_workers=8) as executor:
    futures = [
        executor.submit(route_query, q, e)
        for q, e in zip(queries, embeddings)
    ]
    results = [f.result() for f in futures]
```

### Memory-Mapped Index

```python
# Use memory-mapped files for large indexes
router.save_index("index.bin")

# Load as memory-mapped (zero-copy)
router.load_index_mmap("index.bin")
```

## Custom Encoders

Integrate custom embedding models:

```python
from stratarouter import Encoder

class OpenAIEncoder(Encoder):
    def __init__(self, api_key: str):
        self.client = OpenAI(api_key=api_key)
    
    def encode(self, text: str) -> list[float]:
        response = self.client.embeddings.create(
            input=text,
            model="text-embedding-3-small"
        )
        return response.data[0].embedding
    
    @property
    def dimension(self) -> int:
        return 1536

router = Router(encoder=OpenAIEncoder(api_key="sk-..."))
```

## Incremental Learning

Update routing model based on feedback:

```python
# Track routing decisions
feedback = []

result = router.route(query, embedding)
feedback.append({
    "query": query,
    "predicted": result.route_id,
    "actual": actual_route,
    "correct": result.route_id == actual_route
})

# Periodic retraining
if len(feedback) > 1000:
    router.retrain(feedback)
    feedback.clear()
```

## Route Versioning

Manage route versions:

```python
from stratarouter import VersionedRouter

router = VersionedRouter()

# Create route version
router.add_route_version("billing", version="v1", 
    description="Billing questions"
)

# Update to v2
router.add_route_version("billing", version="v2",
    description="Billing and payment questions"
)

# Route with version pinning
result = router.route(query, embedding, version="v1")

# Gradual rollout
router.rollout("billing", from_version="v1", to_version="v2", 
    percentage=10
)
```

## Monitoring Integration

Track routing metrics:

```python
from stratarouter import MetricsCollector

collector = MetricsCollector(router)

# Automatic metrics collection
result = router.route(query, embedding)

# Get metrics
metrics = collector.get_metrics()
print(f"Accuracy: {metrics['accuracy']}")
print(f"Avg latency: {metrics['avg_latency_ms']}ms")
print(f"Cache hit rate: {metrics['cache_hit_rate']}")

# Export to Prometheus
collector.export_prometheus("/metrics")
```

## Debugging Tools

### Route Explainability

```python
result = router.route(query, embedding, explain=True)

print(f"Route: {result.route_id}")
print(f"Explanation:")
print(f"  Semantic similarity: {result.explanation.semantic_score}")
print(f"  Keyword match: {result.explanation.keyword_score}")
print(f"  Rule match: {result.explanation.rule_score}")
print(f"  Final score: {result.confidence}")
```

### Index Visualization

```python
# Export index for visualization
router.export_index_graph("index.json")

# Visualize in notebook
from stratarouter.viz import visualize_index
visualize_index(router)
```

---

[Core Index](index.md) | [Performance](performance.md) | [Examples](examples.md)
