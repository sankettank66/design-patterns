# KISS Principle (Keep It Simple, Stupid)

## Intent
Most systems work best if they are kept simple rather than made complex.

## Origin
US Navy, 1960s

## Applicability
When you're tempted to over-engineer a solution.

## Structure
Shows complex (over-engineered) vs simple (straightforward) solutions.

```
Complex (Over-engineered)          Simple (Straightforward)
┌──────────────────┐              ┌──────────────────────┐
│  Interfaces       │              │  Single function     │
│  Abstract classes │              │  Loop + conditionals │
│  Strategy pattern │              │  No abstractions     │
│  Factory methods  │              │  Minimal code        │
│  Many files       │              │  One file            │
└──────────────────┘              └──────────────────────┘
```

## Pros
- Easier to understand and reason about
- Simpler to maintain and extend
- Faster to debug and test
- Quicker development cycles

## Cons
- May miss edge cases that a more thorough design catches
- Can be too simplistic for complex domains
- Might lead to duplicated code if over-applied
- Not always suitable for large enterprise systems

## Example: FizzBuzz
One version is overly abstract with interfaces, factories, and strategy pattern. The other is a simple loop with basic conditionals - far easier to read and maintain.
