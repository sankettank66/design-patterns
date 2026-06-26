# Repository Pattern

## Intent
Mediate between the domain and data mapping layers, acting like an in-memory collection of domain objects.

## Also Known As
Data Access Object (DAO) - similar but not identical.

## Applicability
Use the Repository Pattern when you want to:
- Abstract data access logic away from business logic
- Swap storage implementations without changing domain code
- Unit test data access logic by mocking the repository

## Structure
```
┌─────────────────┐      ┌───────────────────────┐
│   Domain Model   │      │  Repository<T>         │
│  (e.g. User)     │      │  + findById(id): T     │
│  - id: string    │◄────►│  + findAll(): T[]      │
│  - name: string  │      │  + save(entity): void  │
│  - email: string │      │  + delete(id): void    │
└─────────────────┘      └──────────┬────────────┘
                                     │ implements
                           ┌─────────┴──────────┐
                           │                     │
                ┌──────────────────┐  ┌──────────────────┐
                │ InMemoryRepo<T>  │  │  SQLRepo<T>       │
                │  (for testing)   │  │  (for production) │
                └──────────────────┘  └──────────────────┘
                           │
                     ┌─────▼─────┐
                     │  Client   │
                     │ (Service) │
                     └───────────┘
```

## Pros & Cons

| Pros | Cons |
|------|------|
| Decouples application from persistence | Leaky abstraction (raw SQL can seep through) |
| Centralizes query logic | Can become complex for complex queries |
| Improves testability (swap with mock) | Adds extra layer of indirection |

## Example
- `UserRepository` interface: `findById`, `findAll`, `save`, `delete`
- `InMemoryUserRepository` - stores users in a `Map`
- `PostgresUserRepository` - stores users in a SQL database (not shown)
