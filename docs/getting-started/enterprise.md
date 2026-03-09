---
icon: material/office-building-outline
---

# Enterprise Getting Started

Quick start guide for StrataRouter Enterprise features.

## Prerequisites

- StrataRouter Core and Runtime installed
- PostgreSQL 12+
- Enterprise license key

## Installation

```bash
pip install stratarouter-enterprise
```

## Configuration

```rust
use stratarouter_enterprise::EnterpriseConfig;

let config = EnterpriseConfig {
    database_url: "postgresql://localhost/stratarouter",
    license_key: "your-license-key",
    enable_multi_tenancy: true,
    enable_rbac: true,
    enable_transaction_log: true,
};
```

## Features

### Multi-Tenancy
See [Multi-Tenancy](../enterprise/multi-tenancy.md)

### Authentication
See [Authentication](../enterprise/authentication.md)

### RBAC
See [RBAC](../enterprise/rbac.md)

### Transaction Log
See [Transaction Log](../enterprise/transaction-log.md)

## See Also

- [Enterprise Overview](../enterprise/overview.md)
- [Core Getting Started](./index.md)
