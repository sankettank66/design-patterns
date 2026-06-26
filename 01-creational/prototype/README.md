# Prototype Design Pattern

## Intent
Specify the kinds of objects to create using a prototypical instance, and create new objects by copying this prototype.

## Applicability
When object creation is expensive, or when you want to avoid subclasses of a creator.

## Structure
```
┌─────────────────┐       ┌──────────────────────────┐
│   Prototype     │       │   ConcretePrototype1     │
│─────────────────│       │──────────────────────────│
│ + clone(): Prot │<──────│ + clone(): Prototype     │
└─────────────────┘       │   returns copy of self   │
        ▲                 └──────────────────────────┘
        │                 ┌──────────────────────────┐
        │                 │   ConcretePrototype2     │
        └────────────────│──────────────────────────│
                          │ + clone(): Prototype     │
                          │   returns copy of self   │
                          └──────────────────────────┘
```

## Pros
- Reduces subclassing
- Hides complexity of object creation
- Performance gain from cloning vs new

## Cons
- Deep copy complexity
- Circular references in cloning

## Example
- Document template system
- Game character spawning
