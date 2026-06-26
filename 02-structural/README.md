# Structural Design Patterns

Structural design patterns explain how classes and objects are
combined to form larger structures. They improve code
flexibility by simplifying relationships between components,
ensuring that changes to one part of the system don't
unnecessarily affect others.

## Why Structural Patterns?

- **Flexibility** – Compose interfaces and implementations
  independently
- **Reusability** – Adapt existing code without modifying it
- **Separation of Concerns** – Decouple abstraction from
  implementation

## Patterns in This Section

| Pattern | Intent |
|---|---|
| Adapter | Match interfaces of different classes |
| Decorator | Add responsibilities to objects dynamically |
| Facade | Provide a simplified interface to a subsystem |
| Composite | Compose objects into tree structures |
| Proxy | Control access to another object |
| Bridge | Separate abstraction from implementation |
| Flyweight | Share objects to support large numbers |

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
