# Observer Design Pattern

## Intent
Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically

## Also Known As
Publisher-Subscriber, Event-Subscriber

## Applicability
- When an abstraction has two aspects (one depends on the other)
- When a change to one object requires changing others

## Structure
```
┌──────────────────────────────────────────────────┐
│                   Subject                        │
├──────────────────────────────────────────────────┤
│ +attach(o: Observer): void                       │
│ +detach(o: Observer): void                       │
│ +notify(): void                                  │
└────────┬─────────────────────────────────────────┘
         │ 1                         *
         │───────────────────────────┤
         ▼                           ▼
┌──────────────────┐      ┌──────────────────┐
│ ConcreteSubject  │      │    Observer      │
├──────────────────┤      ├──────────────────┤
│ -state           │      │ +update(data)    │
│ +getState()      │      └────────┬─────────┘
│ +setState()      │               │
└────────┬─────────┘      ┌────────┴─────────┐
         │                │                  │
         ▼         ┌──────┴──────┐   ┌──────┴──────┐
                   │Concrete     │   │Concrete     │
                   │ObserverA    │   │ObserverB    │
                   ├─────────────┤   ├─────────────┤
                   │+update(data)│   │+update(data)│
                   └─────────────┘   └─────────────┘
```

## Pros
- Loose coupling (subject knows only observer list)
- Supports broadcast communication

## Cons
- Unexpected updates
- Memory leaks if observers aren't detached
- Notification order not guaranteed

## Example
- Weather station broadcasting to displays
- Event systems
