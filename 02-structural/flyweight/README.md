# Flyweight Pattern

## Intent
Use sharing to support large numbers of fine-grained objects efficiently.

## Applicability
- When many similar objects are used and storage cost is high
- When most object state can be made extrinsic

## Structure
```
      Flyweight
    ┌──────────────┐
    │ operation(ext)│
    └──────┬───────┘
           │
    ┌──────┴───────┐   ┌──────────────────┐
    │ ConcreteFw   │   │ FlyweightFactory  │
    │──────────────│   │──────────────────│
    │ intrinsic    │   │ getFlyweight(k)   │
    │--------------│   │──────────────────│
    │ operation(ext)│   │  pool ──────► Fw │
    └──────────────┘   └──────────────────┘
```

## Intrinsic vs Extrinsic State
- **Intrinsic** - shared, stored in flyweight (e.g. character glyph, font, size)
- **Extrinsic** - passed in by client (e.g. position x, y)

## Pros
- Reduces memory usage
- Improves performance

## Cons
- Added complexity
- Trade-off between time and memory

## Example
- Text editor character rendering
- Particle system in games
