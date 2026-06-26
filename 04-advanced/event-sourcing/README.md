# Event Sourcing

## Intent
Store the state of a system as a sequence of events that have happened, rather than the current state.

## Key Concepts
- **Event Store**: Append-only log of all domain events
- **Event Replay**: Rebuilding state by replaying events from the beginning
- **Projection**: Reading events from the store and building a read-optimized view
- **Current State**: Derived by applying all events in order (sum of events)

## Applicability
- When you need a full audit trail of all changes
- When you need temporal queries (state at any point in time)
- When complex state reconstruction or debugging is required
- When you want to support event-driven communication between services

## Structure
```
Aggregates → Events → EventStore (append-only log)
                           ↓
                     Projection(s)
                           ↓
                      ReadModel(s)
```

## Pros
- Complete audit trail and history
- Temporal queries (time travel to any point)
- Excellent debugging and troubleshooting
- Event replay for bug fixes or rebuilding projections
- Decoupled event producers and consumers

## Cons
- Event schema evolution is challenging
- Eventual consistency for read models
- Storage growth over time
- Increased complexity compared to CRUD
- Learning curve for teams

## Example: Bank Account
- `AccountCreated` → account is opened
- `MoneyDeposited` → money added to balance
- `MoneyWithdrawn` → money subtracted from balance
- Balance is never stored directly; it's computed by replaying all events
