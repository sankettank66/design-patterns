# Composition vs Inheritance

## Intent
Favour composition over inheritance for code reuse.

## Inheritance: "is-a" relationship (e.g., Dog extends Animal)

- **Pros:** Simple, direct, polymorphism support
- **Cons:** Tight coupling, fragile base class problem, deep hierarchies are hard to maintain

## Composition: "has-a" relationship (e.g., Car has an Engine)

- **Pros:** Loose coupling, flexible, easier to test, follows OCP
- **Cons:** More complex setup, can be verbose

## Structure

```
Inheritance (is-a):
    Animal → Bird → Eagle (fly)
                   → Penguin (fly - wrong!)

Composition (has-a):
    MovementStrategy ← FlyMovement
                     ← SwimMovement
                     ← WalkMovement

    AnimalComposed ─── has a ───→ MovementStrategy
        ↑                            ↑
    EagleComposed               FlyMovement
    PenguinComposed             SwimMovement
```

## Example

The Bird class demonstrates the problem: inheritance gives `fly()` to all birds, but penguins can't fly. Composition solves this by letting you mix `Flying`, `Swimming`, `Walking` behaviors through a `MovementStrategy` interface, allowing each bird to have only the behaviors it needs.
