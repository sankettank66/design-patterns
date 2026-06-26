# Event-Driven Architecture

## Intent
Design a system where components communicate by producing and consuming events, enabling loose coupling and asynchronous processing.

## Key Concepts
- **Event Producers** – Components that generate events
- **Event Consumers** – Components that react to events
- **Event Channels/Buses** – The medium that transports events between producers and consumers

## Applicability
Use when you need loose coupling between components, real-time reactions, or asynchronous workflows.

## Structure
```
EventProducer → EventBus → EventConsumer(s)
```

## Pros & Cons

| Pros | Cons |
|------|------|
| Loose coupling | Eventual consistency complexity |
| Scalability | Debugging difficulty |
| Extensibility | Event versioning |
| Real-time processing | |

## Example: E-Commerce Order Flow
```
OrderPlaced → InventoryUpdate
            → EmailNotification
            → Analytics
```
