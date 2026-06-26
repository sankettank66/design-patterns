# Lazy Initialization

## Intent
Defer the creation of an object, or the calculation of a value, until it is first needed.

## Also Known As
Lazy Loading, Lazy Evaluation

## Applicability
- When an object is expensive to create but may not be used.
- When you want to improve startup performance.

## Structure
```
┌─────────────────────────┐
│       LazyLoader        │
├─────────────────────────┤
│ - resource: HeavyResource│
├─────────────────────────┤
│ + getResource()         │
│ + isLoaded(): boolean   │
│ ─────────────────────── │
│ if resource is null     │
│   create resource       │
│ return resource         │
└─────────────────────────┘
         │
         ▼
┌─────────────────────────┐
│     HeavyResource       │
├─────────────────────────┤
│ + processData(): string │
└─────────────────────────┘
```

## Pros
- Improved startup time
- Reduces memory usage
- Avoids unnecessary computation

## Cons
- Thread safety concerns
- Unexpected delays on first access
- Harder to reason about

## Example
- Loading heavy config files
- ORM lazy loading
- Expensive computation results
