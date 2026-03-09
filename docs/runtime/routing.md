# Routing

Runtime routing orchestration and decision execution.

## Overview

Runtime routing connects Core decisions to actual execution.

## Basic Flow

```python
from stratarouter import Router
from stratarouter_runtime import CoreRuntimeBridge

# Core router
core_router = Router()
core_router.add_routes([...])
core_router.build_index(embeddings)

# Runtime bridge
bridge = CoreRuntimeBridge(core_router=core_router)

# Route and execute
result = await bridge.execute(
    query="My invoice?",
    context={"user_id": "123"}
)
```

## Routing Strategies

### Direct Routing

```python
# Simple pass-through
result = router.route(query, embedding)
provider = get_provider(result.route_id)
response = await provider.complete(query)
```

### Conditional Routing

```python
result = router.route(query, embedding)

if result.confidence < 0.5:
    # Low confidence → escalate
    response = await escalate_to_human(query)
elif result.route_id == "complex":
    # Complex query → GPT-4
    response = await gpt4_client.complete(query)
else:
    # Simple query → GPT-3.5
    response = await gpt35_client.complete(query)
```

### Multi-Stage Routing

```python
# Stage 1: Domain classification
domain = domain_router.route(query, embedding)

# Stage 2: Specialized routing
if domain.route_id == "support":
    result = support_router.route(query, embedding)
elif domain.route_id == "sales":
    result = sales_router.route(query, embedding)

# Stage 3: Execute
response = await execute(result)
```

## Advanced Patterns

### A/B Testing

```python
import random

def route_with_ab_test(query, embedding, user_id):
    # 50/50 split
    if hash(user_id) % 2 == 0:
        result = router_v1.route(query, embedding)
    else:
        result = router_v2.route(query, embedding)
    
    # Track metrics
    track_metrics(user_id, result)
    
    return result
```

### Ensemble Routing

```python
# Get predictions from multiple routers
results = [
    router1.route(query, embedding),
    router2.route(query, embedding),
    router3.route(query, embedding)
]

# Weighted voting
final_route = weighted_vote(results, weights=[0.5, 0.3, 0.2])
```

### Confidence-Based Fallback

```python
result = router.route(query, embedding)

if result.confidence > 0.9:
    # High confidence → fast model
    response = await fast_model.complete(query)
elif result.confidence > 0.7:
    # Medium confidence → standard model
    response = await standard_model.complete(query)
else:
    # Low confidence → best model
    response = await best_model.complete(query)
```

---

[Runtime Index](index.md) | [Bridge](bridge.md)
