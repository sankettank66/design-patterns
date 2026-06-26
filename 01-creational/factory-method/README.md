# Factory Method

## Intent
Define an interface for creating an object, but let subclasses decide which class to instantiate.

## Also Known As
Virtual Constructor

## Applicability
When a class can't anticipate the class of objects it must create, or wants to delegate creation to subclasses.

## Structure
```
┌─────────────┐       ┌─────────────────┐
│   Creator   │       │    Product      │
├─────────────┤       ├─────────────────┤
│ factoryMethod()│◄────│ operation()     │
│ someOperation()│     └────────┬────────┘
└──────┬───────┘              │
       │                      │
┌──────┴───────┐     ┌────────┴────────┐
│ConcreteCreator│     │ConcreteProduct  │
├──────────────┤     ├─────────────────┤
│factoryMethod()│────►│ operation()     │
└──────────────┘     └─────────────────┘
```

## Pros
- Avoids tight coupling between creator and concrete products
- Follows Single Responsibility Principle (SRP) and Open/Closed Principle (OCP)
- Supports easy extension with new product types

## Cons
- Can lead to many subclasses
- Complexity increases with additional creator-product pairs

## Example Use Case
Document editor creating different types of documents (PDF, Word, HTML).
