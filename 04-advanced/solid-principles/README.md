# SOLID Principles

**SOLID** is a set of five principles of object-oriented design introduced by Robert C. Martin (Uncle Bob). These principles help developers create more maintainable, flexible, and understandable software.

## S - Single Responsibility Principle (SRP)

> A class should have one, and only one, reason to change.

**Example:** Separate report generation from report saving. A `Report` class should handle data, a `ReportFormatter` should handle formatting, and a `ReportRepository` should handle persistence.

## O - Open/Closed Principle (OCP)

> Classes should be open for extension but closed for modification.

**Example:** Instead of modifying a class to support new shapes, use polymorphism or the Strategy pattern. Adding a new shape should mean adding a new class, not editing existing ones.

## L - Liskov Substitution Principle (LSP)

> Subtypes must be substitutable for their base types without altering the correctness of the program.

**Example:** The classic **Rectangle vs Square** problem. A `Square` extending `Rectangle` can break behavior if the base class expects independent width and height mutations.

## I - Interface Segregation Principle (ISP)

> Many specific interfaces are better than one general-purpose interface.

**Example:** Instead of a large `Worker` interface with `work()` and `eat()`, split into `Workable` (for workers that work) and `Eatable` (for workers that eat). Robots can implement only `Workable`.

## D - Dependency Inversion Principle (DIP)

> Depend on abstractions, not concretions.

**Example:** High-level modules should not depend on low-level modules; both should depend on abstractions. Use dependency injection to decouple business logic from infrastructure.
