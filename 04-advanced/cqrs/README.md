# CQRS (Command Query Responsibility Segregation)

## Intent
Segregate operations that read data (queries) from operations that write data (commands).

## Key Concepts
- **Command**: Changes state, returns void
- **Query**: Returns data, no side effects
- Separate models for read and write

## Applicability
When you have different shapes for read vs write operations, or want to scale read/write independently.

## Structure
```
Command Side                  Query Side
┌─────────────┐              ┌─────────────┐
│   Command   │              │    Query    │
└──────┬──────┘              └──────┬──────┘
       │                            │
       ▼                            ▼
┌─────────────┐              ┌─────────────┐
│  Command    │              │   Query     │
│  Handler    │              │   Handler   │
└──────┬──────┘              └──────┬──────┘
       │                            │
       ▼                            ▼
┌─────────────┐              ┌─────────────┐
│  WriteModel │              │  ReadModel  │
│  (canonical)│              │(denormalized)│
└─────────────┘              └─────────────┘
```

## Pros
- Single Responsibility Principle
- Independent scaling of reads/writes
- Optimized query models

## Cons
- Complexity
- Eventual consistency between models
- More code

## Example: Shopping Cart
- `AddItemCommand` (writes) - adds an item to the cart
- `RemoveItemCommand` (writes) - removes an item from the cart
- `GetCartQuery` (reads) - returns the current cart state
- `GetItemCountQuery` (reads) - returns the number of items
