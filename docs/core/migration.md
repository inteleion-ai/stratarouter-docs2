"""
# Migration Guide

## From semantic-router

### Old Code
```python
from semantic_router import Router
router = Router(routes=routes)
```

### New Code
```python
from stratarouter import Router
router = Router()
for route in routes:
    router.add(route)
router.build_index()
```
"""