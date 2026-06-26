# Iterator Design Pattern

## Intent
Provide a way to access the elements of an aggregate object sequentially without exposing its underlying representation.

## Applicability
When you want to traverse a collection without exposing its internal structure, or support multiple traversals.

## Structure
```
┌────────────────────┐        ┌──────────────────┐
│     Aggregate      │        │    Iterator      │
├────────────────────┤        ├──────────────────┤
│ +createIterator()  │───────>│ +hasNext(): bool │
└────────────────────┘        │ +next(): T|null  │
         ▲                    └──────────────────┘
         │                             ▲
┌────────────────────┐        ┌──────────────────┐
│ ConcreteAggregate  │        │ ConcreteIterator │
├────────────────────┤        ├──────────────────┤
│ +createIterator()  │        │ +hasNext()       │
└────────────────────┘        │ +next()          │
                              └──────────────────┘
```

## Pros
- Single Responsibility Principle (separates traversal from collection)
- Supports multiple concurrent traversals
- Simplifies the collection interface

## Cons
- Overkill for simple collections
- Less efficient than direct access for simple scenarios

## Examples
- Tree traversal (in-order, pre-order, post-order)
- Playlist iteration (sequential, shuffled)
- Pagination over large datasets
