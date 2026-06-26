# Advanced Design Patterns & Principles

Advanced topics cover architectural principles and deeper
system-design concepts. They help you build enterprise-level,
scalable, and robust software systems by applying proven
design philosophies alongside traditional patterns.

## Why Advanced Patterns?

- **Architectural Thinking** – Move beyond class-level design
  to system-level decisions
- **Maintainability** – Principles like SOLID, DRY, and KISS
  keep codebases healthy
- **Scalability** – Patterns like CQRS and Event Sourcing
  enable distributed, high-throughput systems

## Topics in This Section

| Topic | Focus |
|---|---|
| SOLID Principles | Five object-oriented design principles |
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

## How to Run

### TypeScript
```bash
cd <topic>/ts
npx ts-node <Topic>.ts
npx jest <Topic>.test.ts
```

### Python
```bash
cd <topic>/python
python <topic>.py
python -m pytest test_<topic>.py
```
