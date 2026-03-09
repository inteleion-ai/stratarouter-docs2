# TCFP Workflows

Execute multi-step workflows with Typed Compositional Flow Protocol.

## Overview

TCFP (Typed Compositional Flow Protocol) is StrataRouter's workflow definition language - think "LLVM IR for AI agents".

## Basic Workflow

```python
from stratarouter_runtime import TCFPWorkflow

workflow = TCFPWorkflow({
    "steps": [
        {"type": "route", "routes": ["billing", "support"]},
        {"type": "llm_call", "provider": "openai"},
        {"type": "validate", "schema": "response_schema"}
    ]
})

result = await workflow.execute(query="My invoice?")
```

## Step Types

### Route Step

```python
{
    "type": "route",
    "routes": ["billing", "technical", "sales"],
    "threshold": 0.5
}
```

### LLM Call Step

```python
{
    "type": "llm_call",
    "provider": "openai",
    "model": "gpt-4",
    "temperature": 0.7,
    "max_tokens": 1000
}
```

### Conditional Step

```python
{
    "type": "conditional",
    "condition": "confidence < 0.8",
    "then": [{"type": "escalate"}],
    "else": [{"type": "respond"}]
}
```

### Loop Step

```python
{
    "type": "loop",
    "max_iterations": 3,
    "while": "status != 'complete'",
    "steps": [
        {"type": "process"},
        {"type": "check_status"}
    ]
}
```

### Parallel Step

```python
{
    "type": "parallel",
    "steps": [
        {"type": "llm_call", "provider": "openai"},
        {"type": "llm_call", "provider": "anthropic"},
        {"type": "llm_call", "provider": "google"}
    ],
    "merge_strategy": "voting"
}
```

## Complete Example

```python
workflow = TCFPWorkflow({
    "name": "customer_support",
    "version": "1.0",
    "steps": [
        # Step 1: Route to category
        {
            "type": "route",
            "routes": ["billing", "technical", "sales"],
            "output": "category"
        },
        
        # Step 2: Conditional processing
        {
            "type": "conditional",
            "condition": "${category.confidence} < 0.8",
            "then": [
                {"type": "escalate", "to": "human"}
            ],
            "else": [
                # Step 3: Generate response
                {
                    "type": "llm_call",
                    "provider": "openai",
                    "model": "gpt-4",
                    "prompt": "Answer: ${query}",
                    "output": "response"
                },
                
                # Step 4: Validate response
                {
                    "type": "validate",
                    "schema": "support_response",
                    "input": "${response}"
                },
                
                # Step 5: Log and return
                {
                    "type": "log",
                    "message": "Completed: ${response}"
                }
            ]
        }
    ]
})

# Execute
result = await workflow.execute({
    "query": "My payment failed"
})
```

## Variables and Context

### Variable Interpolation

```python
{
    "type": "llm_call",
    "prompt": "Question: ${query}\nContext: ${context}",
    "output": "response"
}

# Variables available: ${variable_name}
```

### Context Passing

```python
workflow = TCFPWorkflow(...)

result = await workflow.execute(
    query="My invoice?",
    context={
        "user_id": "123",
        "history": [...]
    }
)
```

## Error Handling

### Retry

```python
{
    "type": "llm_call",
    "provider": "openai",
    "retry": {
        "max_attempts": 3,
        "backoff": "exponential",
        "initial_delay_ms": 100
    }
}
```

### Fallback

```python
{
    "type": "llm_call",
    "provider": "openai",
    "fallback": [
        {"type": "llm_call", "provider": "anthropic"},
        {"type": "llm_call", "provider": "google"}
    ]
}
```

### Error Handling

```python
{
    "type": "try",
    "steps": [
        {"type": "risky_operation"}
    ],
    "catch": [
        {"type": "log", "level": "error"},
        {"type": "escalate"}
    ]
}
```

## Advanced Features

### Sub-Workflows

```python
{
    "type": "workflow",
    "ref": "billing_workflow",
    "input": {"amount": 100}
}

# Defined elsewhere
billing_workflow = TCFPWorkflow({...})
```

### Parallel Execution

```python
{
    "type": "parallel",
    "steps": [
        {"type": "llm_call", "provider": "openai"},
        {"type": "llm_call", "provider": "anthropic"}
    ],
    "merge_strategy": "first_success"  # or "all", "voting"
}
```

### State Persistence

```python
workflow = TCFPWorkflow({
    "persistence": {
        "enabled": True,
        "checkpoint_interval": 5
    },
    "steps": [...]
})

# Auto-saves state every 5 steps
```

## Workflow Validation

### Schema Validation

```python
from stratarouter_runtime import TCFPValidator

validator = TCFPValidator()

# Validate workflow definition
errors = validator.validate(workflow_def)

if errors:
    print(f"Validation errors: {errors}")
```

### Type Checking

```python
workflow = TCFPWorkflow({
    "type_checking": "strict",
    "steps": [
        {
            "type": "llm_call",
            "output": "response: str",  # Type annotation
            "output_schema": {
                "type": "object",
                "properties": {
                    "answer": {"type": "string"}
                }
            }
        }
    ]
})
```

## Monitoring

```python
# Get workflow metrics
metrics = workflow.get_metrics()

print(f"Total executions: {metrics.total_executions}")
print(f"Success rate: {metrics.success_rate:.2%}")
print(f"Avg execution time: {metrics.avg_execution_ms}ms")
print(f"Step success rates: {metrics.step_success_rates}")
```

## Best Practices

### 1. Use Checkpoints for Long Workflows

```python
workflow = TCFPWorkflow({
    "persistence": {"checkpoint_interval": 10},
    "steps": [...]
})
```

### 2. Add Timeouts

```python
{
    "type": "llm_call",
    "timeout_ms": 30000,  # 30 second timeout
    "provider": "openai"
}
```

### 3. Validate Inputs

```python
{
    "type": "validate",
    "input": "${user_input}",
    "schema": "user_query_schema"
}
```

### 4. Log Important Steps

```python
{
    "type": "log",
    "level": "info",
    "message": "Routing to ${category}"
}
```

---

[Runtime Index](index.md) | [Examples](examples.md)
