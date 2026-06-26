# Memento Design Pattern

## Intent
Without violating encapsulation, capture and externalize an object's internal state so that the object can be restored to this state later.

## Applicability
When you need snapshots of an object's state for undo/rollback.

## Structure
```
    Originator                    Caretaker
    +--------+                   +---------+
    | state  |                   |         |
    |--------|                   | m1  m2  |
    | Save() |---returns-------->| m3  m4  |
    | Restore(m)|<---passes------|         |
    +--------+                   +---------+
         |                            |
         | creates                    | manages
         v                            v
       Memento (immutable state snapshot)
       +---------------------+
       | - state             |
       | + getState()        |
       | + readonly timestamp |
       +---------------------+
```

## Pros
- Preserves encapsulation boundaries
- Simplifies originator by delegating state storage
- Supports undo/redo operations easily

## Cons
- Memory overhead if many snapshots are taken
- Caretaker management complexity
- May be expensive if state is large

## Example
- Text editor undo/redo functionality
- Game save points and checkpoint systems
- Transaction rollback in databases
