# Adapter Pattern

## Intent
Convert the interface of a class into another interface clients expect. Adapter lets classes work together that couldn't otherwise because of incompatible interfaces.

## Also Known As
Wrapper

## Applicability
- You want to use an existing class but its interface doesn't match what you need
- You want to create a reusable class that cooperates with unrelated or unforeseen classes
- You need to integrate several existing subclasses but it's impractical to adapt their interface by subclassing every one

## Structure

```
┌──────────────┐       ┌──────────────────┐
│   Target     │       │    Adaptee       │
│  +request()  │       │  +specificReq()  │
│──────────────│       │──────────────────│
│              │       │                  │
└──────┬───────┘       └────────▲─────────┘
       │                        │
       │    ┌──────────────┐    │
       └───►│   Adapter    ├────┘
            │──────────────│
            │ -adaptee     │
            │ +request()   │
            └──────────────┘
```

## Types

| Type | Mechanism | Language Support |
|------|-----------|-----------------|
| **Class Adapter** | Multiple inheritance | Languages with multiple inheritance |
| **Object Adapter** | Composition (preferred) | All languages |

**Prefer Object Adapter** - it uses composition which is more flexible and works in single-inheritance languages like Java, C#, and TypeScript.

## Pros & Cons

**Pros:**
- Single Responsibility Principle: separates interface conversion from business logic
- Open/Closed Principle: introduces new adapters without breaking existing code
- Reuses existing/legacy code without modification

**Cons:**
- Adds another layer of indirection
- Overusing adapters can make the codebase messy and hard to follow

## Real-World Example
Power plug adapter (US to EU): a physical adapter that lets a US plug work in a European socket by converting the plug shape while the electrical signal remains compatible.

## Integration Example
Wrapping a legacy logging library that writes to a file so it conforms to a modern `Logger` interface used throughout the application.
