"""
# Deployment Guide

## Local Deployment

```python
router = Router(mode="local")
```

## Cloud Deployment

```python
router = Router(mode="cloud", api_key="sr-xxx")
```

## Docker

```dockerfile
FROM python:3.11-slim
RUN pip install stratarouter
```
"""