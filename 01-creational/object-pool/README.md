# Object Pool

## Intent
Manage a pool of reusable objects to avoid expensive creation and destruction

## Also known as
Resource Pool

## Applicability
When object creation is expensive, objects are used frequently, and the number of instances is bounded

## Structure
```
┌──────────────┐        ┌──────────────────┐
│   Client     │───────>│   ObjectPool     │
└──────────────┘        └──────────────────┘
                                │
                                │ manages
                                ▼
                        ┌──────────────────┐
                        │  ReusableObject   │
                        ├──────────────────┤
                        │ acquire()         │
                        │ release()         │
                        └──────────────────┘
```

## Pros
- Performance improvement
- Resource management
- Limits instance count

## Cons
- Pool size management complexity
- Thread safety concerns
- Stale objects

## Example
Database connection pool, thread pool, socket pool
