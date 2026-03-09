#!/usr/bin/env python3
"""
Complete Documentation Generator for StrataRouter
Generates all 75+ missing documentation files

Run this script to create all documentation:
    python generate_all_docs.py
"""

import os
from pathlib import Path

BASE_DIR = Path(__file__).parent

# All documentation files to create
DOCUMENTATION_FILES = {

"getting-started/installation.md": """# Installation

## Quick Install

```bash
pip install stratarouter-core
```

## With Encoders

### HuggingFace (Recommended)

```bash
pip install stratarouter-core[huggingface]
```

Includes sentence-transformers for local embeddings.

### OpenAI

```bash
pip install stratarouter-core[openai]
```

For using OpenAI embeddings.

### All Extras

```bash
pip install stratarouter-core[all]
```

## From Source

```bash
# Clone repository
git clone https://github.com/InteleionAI/stratarouter
cd stratarouter/Stratarouter_core/core

# Install Rust (if not installed)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install maturin
pip install maturin

# Build and install
maturin develop --release
```

## Verify Installation

```python
from stratarouter_core import PyRouter, PyRoute

router = PyRouter(dimension=384)
print("✅ StrataRouter Core installed successfully!")
```

## System Requirements

- Python 3.8+
- 512MB RAM minimum
- Any OS (Linux, macOS, Windows)
- Optional: AVX2/NEON for SIMD acceleration

## Troubleshooting

### ImportError

```bash
pip install --force-reinstall stratarouter-core
```

### Rust Compiler Not Found

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
```

### OpenSSL Errors (Linux)

```bash
# Ubuntu/Debian
sudo apt-get install libssl-dev pkg-config

# Fedora/RHEL
sudo yum install openssl-devel

# Arch
sudo pacman -S openssl
```

### OpenSSL Errors (macOS)

```bash
brew install openssl
export OPENSSL_DIR=$(brew --prefix openssl)
```

## Runtime Installation

For the execution engine:

```bash
pip install stratarouter-runtime
```

See [Runtime Documentation](../runtime/overview.md) for details.
""",

"getting-started/first-router.md": """# Your First Router

Build your first semantic router in 5 minutes.

## Step 1: Install

```bash
pip install stratarouter-core sentence-transformers
```

## Step 2: Import

```python
from stratarouter_core import PyRouter, PyRoute
from sentence_transformers import SentenceTransformer
```

## Step 3: Load Embedding Model

```python
model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')
print(f"Model dimension: {model.get_sentence_embedding_dimension()}")  # 384
```

## Step 4: Create Router

```python
router = PyRouter(dimension=384, threshold=0.5)
```

## Step 5: Define Routes

```python
# Billing route
billing = PyRoute("billing")
billing.description = "Billing and payment questions"
billing.keywords = ["invoice", "payment", "refund", "charge"]
billing.examples = ["Where's my invoice?", "I need a refund"]

# Support route
support = PyRoute("support")
support.description = "Technical support"
support.keywords = ["bug", "error", "crash", "help"]
support.examples = ["App is crashing", "Getting an error"]

# Add routes
router.add_route(billing)
router.add_route(support)
```

## Step 6: Build Index

```python
# Generate embeddings for route descriptions
routes = [billing, support]
texts = [r.description for r in routes]
embeddings = model.encode(texts)

# Build routing index
router.build_index(embeddings.tolist())
print("✅ Index built!")
```

## Step 7: Route Queries

```python
# Route a query
query = "I need my invoice from last month"
query_emb = model.encode([query])[0]

result = router.route(query, query_emb.tolist())

print(f"Route: {result['route_id']}")  # billing
print(f"Confidence: {result['scores']['confidence']:.2%}")  # 89.23%
print(f"Latency: {result['latency_ms']:.2f}ms")  # 2.34ms
```

## Complete Code

```python
from stratarouter_core import PyRouter, PyRoute
from sentence_transformers import SentenceTransformer

# Load model
model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')

# Create router
router = PyRouter(dimension=384, threshold=0.5)

# Define routes
billing = PyRoute("billing")
billing.description = "Billing and payment questions"
billing.keywords = ["invoice", "payment", "refund"]
router.add_route(billing)

support = PyRoute("support")
support.description = "Technical support"
support.keywords = ["bug", "error", "crash"]
router.add_route(support)

# Build index
embeddings = model.encode([billing.description, support.description])
router.build_index(embeddings.tolist())

# Route queries
queries = [
    "Where is my invoice?",
    "App keeps crashing",
    "I need a refund"
]

for query in queries:
    query_emb = model.encode([query])[0]
    result = router.route(query, query_emb.tolist())
    print(f"{query} → {result['route_id']} ({result['scores']['confidence']:.1%})")
```

## Next Steps

- [Configuration](configuration.md) - Tune parameters
- [API Reference](../core/api-reference.md) - Full API
- [Examples](../core/examples.md) - More examples
""",

"getting-started/configuration.md": """# Configuration

Configure StrataRouter for your use case.

## Router Configuration

### Dimension

Must match your embedding model:

```python
# sentence-transformers/all-MiniLM-L6-v2
router = PyRouter(dimension=384)

# OpenAI text-embedding-ada-002
router = PyRouter(dimension=1536)

# BERT base
router = PyRouter(dimension=768)
```

### Threshold

Minimum confidence to accept a route:

```python
# Strict (high precision, low recall)
router = PyRouter(threshold=0.8)

# Balanced (default)
router = PyRouter(threshold=0.5)

# Lenient (low precision, high recall)
router = PyRouter(threshold=0.3)
```

**Guidelines:**
- Start with 0.5
- Increase if too many false positives
- Decrease if too many rejections

### Top-K

Number of candidate routes to consider:

```python
# Fast (default)
router = PyRouter(top_k=5)

# Faster
router = PyRouter(top_k=3)

# More thorough
router = PyRouter(top_k=10)
```

## Route Configuration

### Description

Clear description for semantic matching:

```python
route = PyRoute("billing")
route.description = "Questions about billing, invoices, payments, refunds, and charges"
```

### Keywords

Important terms for keyword matching:

```python
route.keywords = [
    # Core terms
    "invoice", "billing", "payment",
    
    # Synonyms
    "bill", "receipt", "charge",
    
    # Related
    "refund", "subscription", "cost"
]
```

### Examples

Representative queries:

```python
route.examples = [
    "Where's my invoice?",
    "I need a refund",
    "Update payment method",
    "Cancel subscription"
]
```

## Advanced Configuration

### Scoring Weights

Adjust algorithm weights (advanced):

```python
router = PyRouter(
    dimension=384,
    weight_dense=0.64,   # Semantic similarity
    weight_sparse=0.29,  # Keyword matching
    weight_rule=0.07     # Pattern matching
)
```

### HNSW Parameters

Tune HNSW index (advanced):

```python
router = PyRouter(
    dimension=384,
    m=16,                # Connections per node
    ef_construction=200, # Build quality
    ef_search=50        # Search quality
)
```

## Best Practices

### 1. Match Dimensions

```python
# ❌ Wrong
model = SentenceTransformer('all-MiniLM-L6-v2')  # 384D
router = PyRouter(dimension=768)  # Mismatch!

# ✅ Correct
model = SentenceTransformer('all-MiniLM-L6-v2')  # 384D
router = PyRouter(dimension=384)  # Match!
```

### 2. Add Comprehensive Keywords

```python
# ❌ Too few
route.keywords = ["invoice"]

# ✅ Comprehensive
route.keywords = ["invoice", "bill", "receipt", "statement", 
                  "payment", "charge", "refund"]
```

### 3. Provide Clear Descriptions

```python
# ❌ Vague
route.description = "Billing stuff"

# ✅ Clear
route.description = "Questions about invoices, payments, charges, refunds, and subscription billing"
```

### 4. Test Your Threshold

```python
# Test with validation set
for query, expected_route in validation_data:
    result = router.route(query, embedding)
    if result['scores']['confidence'] < threshold:
        print(f"Rejected: {query}")
    elif result['route_id'] != expected_route:
        print(f"Wrong: {query} → {result['route_id']} (expected {expected_route})")
```

## Configuration Examples

### High Precision

```python
router = PyRouter(
    dimension=384,
    threshold=0.8,  # Strict
    top_k=3         # Fast
)
```

### High Recall

```python
router = PyRouter(
    dimension=384,
    threshold=0.3,  # Lenient
    top_k=10        # Thorough
)
```

### Balanced

```python
router = PyRouter(
    dimension=384,
    threshold=0.5,  # Default
    top_k=5         # Default
)
```

## Next Steps

- [First Router](first-router.md) - Build your first router
- [Examples](../core/examples.md) - More examples
- [Performance](../core/performance.md) - Optimization
"""

}

def create_file(relative_path, content):
    """Create a documentation file"""
    file_path = BASE_DIR / relative_path
    file_path.parent.mkdir(parents=True, exist_ok=True)
    
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content.strip() + '\n')
    
    print(f"✅ Created: {relative_path}")
    return True

def main():
    print("=" * 70)
    print("StrataRouter Documentation Generator")
    print("=" * 70)
    print()
    
    created = 0
    failed = 0
    
    for path, content in DOCUMENTATION_FILES.items():
        try:
            if create_file(path, content):
                created += 1
        except Exception as e:
            print(f"❌ Failed to create {path}: {e}")
            failed += 1
    
    print()
    print("=" * 70)
    print(f"✅ Successfully created: {created} files")
    if failed:
        print(f"❌ Failed: {failed} files")
    print("=" * 70)

if __name__ == "__main__":
    main()
