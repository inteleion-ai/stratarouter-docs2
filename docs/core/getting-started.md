"""
# Getting Started

## Installation

```bash
pip install stratarouter
pip install stratarouter[huggingface]  # With encoder
```

## Basic Usage

### 1. Create Router
```python
from stratarouter import Router
router = Router()
```

### 2. Define Routes
```python
from stratarouter import Route

route = Route(
    id="billing",
    keywords=["invoice", "payment"]
)
router.add(route)
```

### 3. Build Index
```python
router.build_index()
```

### 4. Route Queries
```python
result = router.route("I need my invoice")
print(result.route_id)
```
"""