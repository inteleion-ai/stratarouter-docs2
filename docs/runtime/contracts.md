# Contracts & Enforcement

Contract validation and policy enforcement for secure, reliable LLM routing.

## Overview

The Contracts and Enforcement system ensures that all routing decisions and executions comply with predefined contracts, constraints, and policies. This is critical for:

- **Safety**: Prevent harmful or unintended model behavior
- **Compliance**: Enforce regulatory requirements
- **Reliability**: Validate execution plans before running
- **Debugging**: Clear contract violations for troubleshooting

## Architecture

```
┌─────────────────┐
│   Execution     │
│     Plan        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Pre-Flight    │
│   Validation    │  ← Enforcer
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    Execute      │
│                 │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Post-Flight    │
│  Validation     │  ← Enforcer
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     Result      │
└─────────────────┘
```

## Contracts Module

Defines the contract types for execution plans and results.

### Execution Plan Contract

```rust
use stratarouter_runtime::contracts::v1::ExecutionPlan;

let plan = ExecutionPlan {
    id: "plan_12345".to_string(),
    decision_id: "decision_67890".to_string(),
    target: RoutingTarget {
        provider: "openai".to_string(),
        model: "gpt-4".to_string(),
    },
    confidence: 0.92,
    steps: vec![
        ExecutionStep {
            id: "step_1".to_string(),
            action: "route".to_string(),
        },
    ],
};

// Validate contract
match plan.validate() {
    Ok(()) => println!("Plan is valid"),
    Err(e) => println!("Plan validation failed: {}", e),
}
```

### Routing Target

Specifies which model to use:

```rust
pub struct RoutingTarget {
    /// Provider name (e.g., "openai", "anthropic")
    pub provider: String,
    
    /// Model identifier (e.g., "gpt-4", "claude-3-opus")
    pub model: String,
}
```

### Execution Steps

Individual actions in the execution plan:

```rust
pub struct ExecutionStep {
    /// Unique step identifier
    pub id: String,
    
    /// Action to perform
    pub action: String,
}
```

### Execution Result Contract

```rust
use stratarouter_runtime::contracts::v1::{ExecutionResult, OutcomeType};

let result = ExecutionResult {
    plan_id: "plan_12345".to_string(),
    decision_id: "decision_67890".to_string(),
    outcome: OutcomeType::Success,
    data: vec![/* response data */],
    response: Some(vec![/* formatted response */]),
    latency_ms: 1250,
    cost_usd: 0.03,
    provider: "openai".to_string(),
    model: "gpt-4".to_string(),
    confidence_used: 0.92,
    retry_count: 0,
    used_fallback: false,
};
```

### Outcome Types

```rust
pub enum OutcomeType {
    Success,   // Execution completed successfully
    Failure,   // Execution failed
    Timeout,   // Execution timed out
}
```

### Full Result Data

```rust
pub struct ExecutionResult {
    /// Plan that was executed
    pub plan_id: String,
    
    /// Original routing decision ID
    pub decision_id: String,
    
    /// Outcome type
    pub outcome: OutcomeType,
    
    /// Raw response data
    pub data: Vec<u8>,
    
    /// Formatted response (if available)
    pub response: Option<Vec<u8>>,
    
    /// Execution latency in milliseconds
    pub latency_ms: u64,
    
    /// Cost in USD
    pub cost_usd: f64,
    
    /// Provider used
    pub provider: String,
    
    /// Model used
    pub model: String,
    
    /// Confidence score used for routing
    pub confidence_used: f64,
    
    /// Number of retry attempts
    pub retry_count: u32,
    
    /// Whether fallback route was used
    pub used_fallback: bool,
}
```

## Enforcement Module

Validates execution plans and results against constraints.

### Pre-Execution Validation

Check constraints before executing:

```rust
use stratarouter_runtime::enforcement::{ConstraintEnforcer, ConstraintViolation};

let enforcer = ConstraintEnforcer::new();

// Validate plan before execution
match enforcer.validate_pre_execution(&plan) {
    Ok(()) => {
        // Safe to execute
        let result = execute_plan(plan).await?;
    }
    Err(violations) => {
        for violation in violations {
            eprintln!("Contract violation: {}", violation.message);
        }
        return Err("Cannot execute - contract violations detected");
    }
}
```

### Post-Execution Validation

Verify results meet expectations:

```rust
// Validate result after execution
match enforcer.validate_post_execution(&plan, &result) {
    Ok(()) => {
        // Result is valid
        return Ok(result);
    }
    Err(violations) => {
        // Result doesn't meet contract
        warn!("Post-execution violations: {:?}", violations);
        
        // Could trigger:
        // - Alerting
        // - Retry with different provider
        // - Circuit breaker
        // - Incident logging
    }
}
```

### Constraint Types

Common constraints that can be enforced:

**Budget Constraints**:
```rust
// Ensure cost doesn't exceed limit
if result.cost_usd > plan.max_cost_usd {
    return Err(ConstraintViolation {
        message: format!(
            "Cost ${} exceeds limit ${}",
            result.cost_usd,
            plan.max_cost_usd
        ),
    });
}
```

**Latency Constraints**:
```rust
// Ensure response time is acceptable
if result.latency_ms > plan.max_latency_ms {
    return Err(ConstraintViolation {
        message: format!(
            "Latency {}ms exceeds limit {}ms",
            result.latency_ms,
            plan.max_latency_ms
        ),
    });
}
```

**Quality Constraints**:
```rust
// Ensure confidence threshold met
if result.confidence_used < plan.min_confidence {
    return Err(ConstraintViolation {
        message: format!(
            "Confidence {} below minimum {}",
            result.confidence_used,
            plan.min_confidence
        ),
    });
}
```

**Safety Constraints**:
```rust
// Ensure no policy violations
if result.contains_unsafe_content {
    return Err(ConstraintViolation {
        message: "Response contains unsafe content".to_string(),
    });
}
```

### Custom Constraints

Implement custom validation logic:

```rust
impl ConstraintEnforcer {
    pub fn add_custom_constraint<F>(
        &mut self,
        name: String,
        validator: F,
    ) where
        F: Fn(&ExecutionPlan, &ExecutionResult) -> Result<(), String> + 'static,
    {
        self.custom_constraints.insert(name, Box::new(validator));
    }
}

// Add custom constraint
enforcer.add_custom_constraint(
    "pii_check".to_string(),
    |plan, result| {
        if contains_pii(&result.response) {
            Err("Response contains PII".to_string())
        } else {
            Ok(())
        }
    },
);
```

## Sandbox Module

Isolated execution environment with resource limits.

### Overview

The Sandbox provides isolated execution of routing plans with enforced resource quotas to prevent:

- Memory exhaustion
- CPU overuse  
- Infinite loops
- Resource leaks

```rust
use stratarouter_runtime::sandbox::{ExecutionSandbox, ResourceQuota};

// Create sandbox with limits
let sandbox = ExecutionSandbox::new(ResourceQuota {
    max_memory_mb: 512,
    max_cpu_percent: 80.0,
    max_duration_secs: 30,
});

// Execute plan in sandbox
match sandbox.execute(&plan, async {
    // Isolated execution
    execute_llm_call(&plan.target).await
}).await {
    Ok(result) => {
        println!("Execution succeeded: {:?}", result);
    }
    Err(e) => {
        println!("Execution failed: {}", e);
        // Could be: timeout, memory limit, etc.
    }
}
```

### Resource Quotas

Configure execution limits:

```rust
pub struct ResourceQuota {
    /// Maximum memory usage in MB
    pub max_memory_mb: usize,
    
    /// Maximum CPU usage percentage
    pub max_cpu_percent: f64,
    
    /// Maximum execution duration in seconds
    pub max_duration_secs: u64,
}

impl Default for ResourceQuota {
    fn default() -> Self {
        Self {
            max_memory_mb: 1024,
            max_cpu_percent: 80.0,
            max_duration_secs: 300,
        }
    }
}
```

### Timeout Protection

Prevent hung executions:

```rust
use tokio::time::{timeout, Duration};

let quota = ResourceQuota {
    max_duration_secs: 30,
    ..Default::default()
};

let sandbox = ExecutionSandbox::new(quota);

// Execution will timeout after 30 seconds
match sandbox.execute(&plan, async {
    // Long-running operation
    tokio::time::sleep(Duration::from_secs(100)).await;
    Ok("completed")
}).await {
    Ok(result) => println!("Completed: {:?}", result),
    Err(e) => println!("Timed out: {}", e),
}
```

### Memory Limits

(Future enhancement - currently a stub):

```rust
// Future: Track and limit memory usage
let sandbox = ExecutionSandbox::new(ResourceQuota {
    max_memory_mb: 256,
    ..Default::default()
});

// Will fail if allocation exceeds 256MB
sandbox.execute(&plan, async {
    let big_buffer = vec![0u8; 512 * 1024 * 1024]; // 512MB - exceeds limit!
    Ok(())
}).await // Returns Err("Memory limit exceeded")
```

## Feedback Module

Collect execution feedback for learning and optimization.

### Overview

The Feedback module enables collection of execution outcomes, performance data, and user feedback to improve routing decisions over time.

```rust
use stratarouter_runtime::feedback::{FeedbackChannel, ExecutionFeedback};
use chrono::Utc;

let feedback = FeedbackChannel::new();

// Send execution feedback
feedback.send_feedback(ExecutionFeedback {
    execution_id: "exec_12345".to_string(),
    outcome: OutcomeType::Success,
    duration_ms: 1250,
    success: true,
}).await?;
```

### Execution Feedback

Track execution outcomes:

```rust
pub struct ExecutionFeedback {
    /// Unique execution identifier
    pub execution_id: String,
    
    /// Outcome type
    pub outcome: OutcomeType,
    
    /// Duration in milliseconds
    pub duration_ms: u64,
    
    /// Whether execution was successful
    pub success: bool,
}
```

### Result Emission

Emit execution results for external systems:

```rust
// Emit result to feedback channel
feedback.emit_result(execution_result).await?;

// Can be consumed by:
// - Analytics systems
// - Monitoring dashboards
// - Machine learning pipelines
// - Alerting systems
```

### Use Cases

**Learning from Failures**:
```rust
if !execution_feedback.success {
    // Analyze failure patterns
    // Adjust routing weights
    // Update confidence calibration
    feedback.send_feedback(execution_feedback).await?;
}
```

**Performance Optimization**:
```rust
if execution_feedback.duration_ms > target_latency {
    // Record slow execution
    // Consider different provider
    // Update performance models
    feedback.send_feedback(execution_feedback).await?;
}
```

**Cost Optimization**:
```rust
if result.cost_usd > expected_cost {
    // Record cost overrun
    // Adjust cost predictions
    // Consider cheaper alternatives
    feedback.emit_result(result).await?;
}
```

## Complete Integration Example

Putting it all together:

```rust
use stratarouter_runtime::{
    contracts::v1::{ExecutionPlan, ExecutionResult, OutcomeType},
    enforcement::ConstraintEnforcer,
    sandbox::{ExecutionSandbox, ResourceQuota},
    feedback::FeedbackChannel,
};

#[tokio::main]
async fn main() -> Result<()> {
    // 1. Set up enforcement
    let enforcer = ConstraintEnforcer::new();
    
    // 2. Set up sandbox
    let sandbox = ExecutionSandbox::new(ResourceQuota {
        max_memory_mb: 512,
        max_cpu_percent: 80.0,
        max_duration_secs: 30,
    });
    
    // 3. Set up feedback channel
    let feedback = FeedbackChannel::new();
    
    // 4. Create execution plan
    let plan = ExecutionPlan {
        id: "plan_12345".to_string(),
        decision_id: "decision_67890".to_string(),
        target: RoutingTarget {
            provider: "openai".to_string(),
            model: "gpt-4".to_string(),
        },
        confidence: 0.92,
        steps: vec![/* execution steps */],
    };
    
    // 5. Pre-flight validation
    enforcer.validate_pre_execution(&plan)?;
    
    // 6. Execute in sandbox
    let result = sandbox.execute(&plan, async {
        // Execute LLM call
        execute_llm_request(&plan).await
    }).await?;
    
    // 7. Post-flight validation
    enforcer.validate_post_execution(&plan, &result)?;
    
    // 8. Send feedback
    feedback.emit_result(result.clone()).await?;
    feedback.send_feedback(ExecutionFeedback {
        execution_id: result.plan_id.clone(),
        outcome: result.outcome,
        duration_ms: result.latency_ms,
        success: result.outcome == OutcomeType::Success,
    }).await?;
    
    Ok(())
}

async fn execute_llm_request(plan: &ExecutionPlan) -> Result<ExecutionResult> {
    // Implementation details...
    todo!()
}
```

## Future Enhancements

**Currently Stub Implementations** - Will be fully implemented in future versions:

1. **Contracts Module**:
   - Complex multi-step execution plans
   - Conditional execution flows
   - Parallel execution support

2. **Enforcement Module**:
   - Rich constraint DSL
   - Custom validation rules
   - Policy-as-code support

3. **Sandbox Module**:
   - Memory tracking and limits
   - CPU usage monitoring
   - Network isolation
   - Filesystem sandboxing

4. **Feedback Module**:
   - Structured feedback collection
   - A/B testing support
   - Automated model retraining triggers

## See Also

- [Execution Engine](execution-engine.md) - Request execution
- [Limits & Quotas](limits.md) - Resource management
- [Observability](observability.md) - Monitoring
- [TCFP Workflows](tcfp.md) - Workflow orchestration
