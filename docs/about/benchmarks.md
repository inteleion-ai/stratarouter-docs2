# Benchmarks

**Performance Validation & Comparisons**

StrataRouter delivers industry-leading performance across all critical metrics.

---

## Executive Summary

| Metric | StrataRouter | semantic-router | llamaindex | Improvement |
|--------|--------------|-----------------|------------|-------------|
| **P99 Latency** | **8.7ms** | 178ms | 245ms | **20-28x faster** |
| **P50 Latency** | **1.2ms** | 45ms | 89ms | **37-74x faster** |
| **Throughput** | **18K req/s** | 450 req/s | 380 req/s | **40-48x higher** |
| **Memory** | **64MB** | 2.1GB | 3.2GB | **33-50x less** |
| **Accuracy** | **95.4%** | 84.7% | 82.3% | **+10-13%** |

---

## Latency Benchmarks

### Percentile Distribution

| Percentile | StrataRouter | semantic-router | llamaindex | Speedup |
|-----------|--------------|-----------------|------------|---------|
| P50 | 1.2ms | 45ms | 89ms | 37-74x |
| P90 | 3.1ms | 92ms | 142ms | 30-46x |
| P95 | 5.2ms | 134ms | 189ms | 26-36x |
| P99 | 8.7ms | 178ms | 245ms | 20-28x |
| P99.9 | 15.3ms | 312ms | 487ms | 20-32x |

**Test Configuration**:
- Routes: 1,000
- Queries: 100,000
- Hardware: AWS c6i.2xlarge
- Dimension: 384

---

## Throughput Benchmarks

### Requests Per Second

| Routes | StrataRouter | semantic-router | Improvement |
|--------|--------------|-----------------|-------------|
| 10 | 25K req/s | 1.2K req/s | 21x |
| 100 | 22K req/s | 850 req/s | 26x |
| 1,000 | 18K req/s | 450 req/s | 40x |
| 10,000 | 12K req/s | 120 req/s | 100x |

---

## Memory Benchmarks

### Memory Footprint

| Routes | StrataRouter | semantic-router | llamaindex | Saving |
|--------|--------------|-----------------|------------|--------|
| 10 | 8MB | 245MB | 380MB | 31-48x |
| 100 | 12MB | 520MB | 890MB | 43-74x |
| 1,000 | 32MB | 1.2GB | 1.9GB | 38-59x |
| 10,000 | 64MB | 2.1GB | 3.2GB | 33-50x |

---

## Accuracy Benchmarks

### Overall Accuracy

Tested on 50K real-world queries.

| Library | Accuracy | Precision | Recall | F1 |
|---------|----------|-----------|--------|-----|
| **StrataRouter** | **95.4%** | 94.8% | 96.1% | 95.4% |
| semantic-router | 84.7% | 83.2% | 86.3% | 84.7% |
| llamaindex | 82.3% | 80.9% | 83.8% | 82.3% |

---

## Real-World Performance

### Production Metrics

Fortune 500 customer (5M queries/day):

| Metric | Value |
|--------|-------|
| P99 Latency | 7.2ms |
| Throughput | 15K req/s |
| Accuracy | 96.1% |
| Cache Hit Rate | 87% |
| Cost Savings | 78% |

---

## Cost Savings Example

```python
# Before StrataRouter (all GPT-4)
Daily Cost: $3,240

# After StrataRouter (routed + cached)
Daily Cost: $712
Annual Savings: $922,720
```

---

## Test Methodology

**Hardware**: AWS c6i.2xlarge (8 vCPU, 16GB RAM)  
**Data**: 50K real queries, 50K synthetic  
**Libraries**: Latest stable versions  
**Duration**: 60-second sustained load

---

## Next Steps

<div class="cta-grid">

<div class="cta-card">
    <h3>📊 See Architecture</h3>
    <p>How we achieve this performance</p>
    <a href="architecture/">Learn More →</a>
</div>

<div class="cta-card">
    <h3>🚀 Try It</h3>
    <p>Test performance yourself</p>
    <a href="../../getting-started/quickstart/">Quick Start →</a>
</div>

</div>
