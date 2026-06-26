# Composite Design Pattern

## Intent
Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.

## Applicability
- When you want to represent part-whole hierarchies
- When clients should be able to ignore the difference between individual and composite objects

## Structure
```
          ┌──────────────┐
          │  Component   │
          ├──────────────┤
          │+ getName()   │
          │+ getSize()   │
          └──────┬───────┘
                 │
         ┌───────┴───────┐
         │               │
    ┌────┴────┐    ┌─────┴──────┐
    │  File   │    │ Directory  │
    ├─────────┤    ├────────────┤
    │+ getSize│    │- children  │
    └─────────┘    │+ add()     │
                   │+ remove()  │
                   │+ getSize() │
                   └────────────┘
```

## Pros
- Makes client code simple (treats all objects uniformly)
- Easy to add new component types

## Cons
- Can make system overly general
- Difficult to restrict components

## Example
- File system (files and folders both have size/name)
- UI component tree
