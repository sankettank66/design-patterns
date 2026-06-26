# Singleton Pattern

## Intent

Ensure a class has only one instance and provide a global access point to it.

## Also Known As

Single instance, Global variable alternative

## Applicability

Use the Singleton pattern when:
- Exactly one instance of a class is needed
- The instance must be accessible globally
- Examples: logging, configuration managers, thread pools, database connection pools

## Structure

```
┌─────────────────────────────┐
│          Singleton          │
├─────────────────────────────┤
│ - instance: Singleton       │
├─────────────────────────────┤
│ - Singleton()               │
│ + getInstance(): Singleton  │
│ + someBusinessLogic()       │
└─────────────────────────────┘
```

## Pros

- Controlled access to the sole instance
- Reduced namespace pollution
- Permits refinement of operations (subclassing)
- Lazy initialization is possible

## Cons

- Violates the Single Responsibility Principle (SRP)
- Can hide dependencies (global state)
- Harder to test (difficult to mock)
- Global state issues in multithreaded contexts
- Can become a bottleneck

## Real-World Examples

- **Logger**: A single logger instance used across the application
- **Configuration Manager**: Centralized application config store
- **Connection Pool Manager**: Manages a pool of database connections
- **Thread Pool**: Single thread pool managing concurrent tasks

## Code Walkthrough

### TypeScript

The `Singleton` class holds a private static `instance` property. The constructor is private to prevent direct instantiation. The static `getInstance()` method checks if an instance already exists; if not, it creates one and returns it. This ensures all calls return the same object. The `someBusinessLogic()` method demonstrates the instance is functional.

### Python

The Python implementation uses the `__new__` dunder method override. The class-level `_instance` variable stores the single instance. In `__new__`, if `_instance` is `None`, the parent `__new__` creates the object; otherwise the existing instance is returned. The `some_business_logic()` method mirrors the TypeScript version.
