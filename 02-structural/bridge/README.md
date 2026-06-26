# Bridge Design Pattern

## Intent
Decouple an abstraction from its implementation so that the two can vary independently.

## Applicability
When you want to avoid a permanent binding between abstraction and implementation, or to extend both independently.

## Structure
```
Abstraction ──────► Implementor (interface)
    │                      │
RefinedAbstraction    ConcreteImplementorA
                      ConcreteImplementorB
```

## Pros
- OCP: can extend both abstraction and implementation hierarchies
- SRP: abstraction focuses on high-level logic, implementation on details
- Reduces class explosion from combinatorial growth

## Cons
- Adds complexity by introducing extra indirection
- Requires correctly understanding and splitting abstraction from implementation

## Example
Remote control (abstraction) for different devices (implementations - TV, Radio).
