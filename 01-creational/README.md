# Creational Design Patterns

Creational design patterns deal with object creation in a
flexible and efficient manner. They help you control how and
when objects are instantiated, abstracting the instantiation
process to make a system independent of how its objects are
created, composed, and represented.

## Why Creational Patterns?

- **Flexibility** – Choose which objects to create at runtime
- **Reusability** – Centralise creation logic rather than
  scattering `new` calls across the codebase
- **Decoupling** – Client code depends on interfaces, not
  concrete classes

## Patterns in This Section

| Pattern | Intent |
|---|---|
| Singleton | Ensure a class has exactly one instance |
| Factory Method | Delegate object creation to subclasses |
| Abstract Factory | Create families of related objects |
| Builder | Construct complex objects step by step |
| Prototype | Clone existing objects via a prototype |
| Object Pool | Reuse objects from a fixed pool |
| Lazy Init | Defer object creation until first use |

## How to Run

### TypeScript
```bash
cd <pattern>/ts
npx ts-node <Pattern>.ts
# or run tests
npx jest <Pattern>.test.ts
```

### Python
```bash
cd <pattern>/python
python <pattern>.py
# or run tests
python -m pytest test_<pattern>.py
```
