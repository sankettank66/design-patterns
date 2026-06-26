# CQRS vs Event Sourcing

CQRS and Event Sourcing are often used together but are independent patterns.

## CQRS alone
Separate read/write models, different data stores possible.

## Event Sourcing alone
Append-only event log, can have single model.

## Together
CQRS + Event Sourcing complement each other: events feed the write model, projections build the read model.

## Comparison

| Aspect | CQRS | Event Sourcing | Both |
|--------|------|----------------|------|
| Read/Write separation | Yes | No | Yes |
| Event log | No | Yes | Yes |
| Current state store | Yes | Optional | Optional |
| Projections | Optional | Optional | Yes |
| Audit trail | Manual | Built-in | Built-in |

## When to Use

- **CQRS**: High read/write contention, different read/write performance needs
- **Event Sourcing**: Audit trails, temporal queries, event-driven workflows
- **Both**: Complex domains needing full audit + scalable queries
