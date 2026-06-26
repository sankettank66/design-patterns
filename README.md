# Design Pattern Basics

Design patterns provide reusable solutions to common software
design problems. They help developers write cleaner,
maintainable, and scalable applications by following proven
architectural approaches rather than reinventing the wheel for
every project.

---

## Introduction

A design pattern is a general, repeatable solution to a
frequently occurring problem in software design. Patterns are
not finished designs that can be transformed directly into
code; they are templates for how to solve a problem in
different situations.

### Why Use Design Patterns?

- **Reusability** – Apply proven solutions instead of
  reinventing the wheel.
- **Maintainability** – Clear structure makes code easier to
  understand and modify.
- **Communication** – Shared vocabulary helps teams discuss
  designs efficiently.
- **Scalability** – Patterns promote loose coupling and high
  cohesion, making systems easier to grow.

---

## Types of Design Patterns

Design patterns are broadly categorised into three groups
originally defined by the **Gang of Four**, plus a fourth
category for modern architectural patterns:

| Category | Focus | Example |
|---|---|---|
| **Creational** | Object creation mechanisms | Singleton, Factory |
| **Structural** | Class/object composition | Adapter, Decorator |
| **Behavioral** | Communication between objects | Observer, Strategy |
| **Advanced** | Architectural & design principles | SOLID, CQRS |

---

## Gang of Four (GoF) Overview

The **Gang of Four** (Erich Gamma, Richard Helm, Ralph Johnson,
and John Vlissides) published *Design Patterns: Elements of
Reusable Object-Oriented Software* in 1994. Their work
catalogued **23 classic patterns** organised into three
categories:

### Creational Patterns (7)

Deal with object creation, hiding the creation logic rather
than instantiating objects directly with `new`.

| Pattern | Purpose |
|---|---|
| Singleton | Ensure a class has only one instance |
| Factory Method | Delegate object creation to subclasses |
| Abstract Factory | Create families of related objects |
| Builder | Construct complex objects step by step |
| Prototype | Clone existing objects instead of creating new ones |
| Object Pool | Reuse and manage a pool of reusable objects |
| Lazy Init | Defer object creation until first use |

### Structural Patterns (7)

Concern class and object composition to form larger structures.

| Pattern | Purpose |
|---|---|
| Adapter | Match interfaces of different classes |
| Decorator | Add responsibilities to objects dynamically |
| Facade | Provide a simplified interface to a subsystem |
| Composite | Compose objects into tree structures |
| Proxy | Control access to another object |
| Bridge | Separate abstraction from implementation |
| Flyweight | Share objects to support large numbers |

### Behavioral Patterns (10)

Focus on communication and assignment of responsibilities
between objects.

| Pattern | Purpose |
|---|---|
| Observer | Notify multiple objects of state changes |
| Strategy | Encapsulate interchangeable algorithms |
| Command | Encapsulate requests as objects |
| Chain of Resp. | Pass requests along a chain of handlers |
| Template Method | Define skeleton of an algorithm |
| Iterator | Traverse collections without exposing internals |
| State | Alter behaviour when internal state changes |
| Mediator | Reduce coupling between communicating objects |
| Memento | Capture & restore an object's internal state |
| Visitor | Add operations to object structures without changing them |

### Advanced Patterns & Principles (12)

Architectural patterns and design principles for building
scalable, maintainable systems.

| Topic | Focus |
|---|---|
| SOLID Principles | Five OO design principles (SRP, OCP, LSP, ISP, DIP) |
| DRY Principle | Don't Repeat Yourself |
| KISS Principle | Keep It Simple, Stupid |
| YAGNI Principle | You Ain't Gonna Need It |
| Dependency Injection | Invert control for loose coupling |
| Composition vs Inheritance | Favour composition over inheritance |
| Event-Driven Architecture | React to events asynchronously |
| CQRS | Separate reads from writes |
| Event Sourcing | Store events as the source of truth |
| CQRS vs Event Sourcing | When to use each approach |
| Repository Pattern | Abstract data access |
| MVC Pattern | Separate concerns in UI apps |

---

## Repository Structure

```
design-patterns/
  README.md
  01-creational/       # 7 creational patterns
  02-structural/       # 7 structural patterns
  03-behavioral/       # 10 behavioral patterns
  04-advanced/         # 12 advanced patterns & principles
```

Each pattern folder contains:
- `README.md` – Explanation, intent, pros/cons, example
- `ts/` – TypeScript implementation + tests
- `python/` – Python implementation + tests
