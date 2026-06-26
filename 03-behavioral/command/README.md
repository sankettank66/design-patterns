# Command Design Pattern

## Intent
Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.

## Applicability
When you want to parameterize objects with operations, queue operations, or support undo/redo.

## Structure
```
┌──────────┐        ┌──────────────┐
│ Command  │◄───────│  Invoker     │
│──────────│        │──────────────│
│ execute()│        │ setCommand() │
│ undo()   │        │ press()      │
└────┬─────┘        └──────────────┘
     │
     │implements
     │
┌────▼──────────┐   ┌──────────────┐
│ ConcreteCmd   │───│   Receiver   │
│───────────────│   │──────────────│
│ execute()     │   │ action()     │
│ undo()        │   └──────────────┘
└───────────────┘
```

## Pros
- Single Responsibility Principle (SRP)
- Open/Closed Principle (OCP)
- Supports undo/redo operations
- Supports queuing and logging of requests

## Cons
- Many small classes
- Added complexity

## Example
Remote control buttons, text editor operations (copy/paste).
