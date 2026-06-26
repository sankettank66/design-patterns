# Behavioral Design Patterns

Behavioral patterns define how objects communicate and
distribute responsibilities. They help manage workflows,
interactions, and decision-making within a system by
abstracting the flow of control and data between objects.

## Why Behavioral Patterns?

- **Flexible Communication** – Define how objects interact
  without tight coupling
- **Distributed Responsibility** – Spread behaviour across
  classes rather than centralising it
- **Easier Maintenance** – Change interaction patterns without
  modifying the participating classes

## Patterns in This Section

| Pattern | Intent |
|---|---|
| Observer | Notify multiple objects of state changes |
| Strategy | Encapsulate interchangeable algorithms |
| Command | Encapsulate requests as objects |
| Chain of Resp. | Pass requests along a chain of handlers |
| Template Method | Define skeleton of an algorithm |
| Iterator | Traverse collections without exposing internals |
| State | Alter behaviour when internal state changes |
| Mediator | Reduce coupling between communicating objects |
| Memento | Capture & restore an object's internal state |
| Visitor | Add operations to object structures without changing them |

## How to Run

### TypeScript
```bash
cd <pattern>/ts
npx ts-node <Pattern>.ts
npx jest <Pattern>.test.ts
```

### Python
```bash
cd <pattern>/python
python <pattern>.py
python -m pytest test_<pattern>.py
```
