# State Pattern

## Intent
Allow an object to alter its behavior when its internal state changes. The object will appear to change its class.

## Applicability
- When an object's behavior depends on its state and must change at runtime
- When operations have large conditional statements depending on state

## Structure
```
┌──────────────┐       ┌──────────────────┐
│   Context    │──────>│   State          │
├──────────────┤       ├──────────────────┤
│ state: State │       │ + handle()       │
│ + request()  │       └──────────────────┘
└──────┬───────┘              ▲
       │               ┌──────┴──────┐
       │               │             │
       │      ┌────────┴──┐  ┌───────┴───────┐
       │      │ConcreteA  │  │  ConcreteB    │
       │      ├───────────┤  ├───────────────┤
       └──────│+ handle() │  │ + handle()    │
              └───────────┘  └───────────────┘
```

## Pros/Cons
| Pros | Cons |
|------|------|
| Single Responsibility Principle | Can overcomplicate if few states |
| Open/Closed Principle |       |
| Eliminates large conditionals |       |
| Makes state transitions explicit |       |

## Examples
- Document workflow (draft, moderation, published)
- Media player states (playing, paused, stopped)
