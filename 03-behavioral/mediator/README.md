# Mediator Design Pattern

## Intent
Define an object that encapsulates how a set of objects interact. Mediator promotes loose coupling by keeping objects from referring to each other explicitly.

## Applicability
When communication between objects is complex, or you want to reuse individual objects independently.

## Structure
```
┌─────────────┐      ┌──────────────────┐
│  Mediator   │      │   Colleague      │
├─────────────┤      ├──────────────────┤
│+notify()    │◄─────│-mediator:Mediator│
└──────┬──────┘      └──────────────────┘
       │                        ▲
       │                        │
┌──────┴──────────┐    ┌────────┴──────────┐
│ ConcreteMediator│    │ ConcreteColleague │
├─────────────────┤    ├───────────────────┤
│-colleagues[]    │    │+send()            │
│+notify()        │    │+receive()         │
└─────────────────┘    └───────────────────┘
```

## Pros
- Reduces coupling between components
- Simplifies object protocols
- Centralizes control logic

## Cons
- Mediator can become a "god object"
- Adds complexity to the design

## Examples
- Chat room (users communicate through a central room)
- Air traffic control (planes communicate via tower)
- GUI dialog components (coordinated by dialog class)
