# Dependency Injection

## Intent
Inject dependencies into a class rather than having the class create them internally

## Also Known As
Inversion of Control (IoC)

## Types
- Constructor injection
- Setter injection
- Interface injection

## Applicability
When you want loose coupling, testability, or interchangeable implementations

## Structure
```
┌─────────────────────────────────────────────────────────┐
│                        Client                           │
│                   ┌──────────────┐                      │
│                   │  Service     │──────> «interface»   │
│                   │              │       EmailSender    │
│                   │  send()      │       ────────────   │
│                   └──────────────┘       +send()        │
│                         ▲                   ▲           │
│                         │                   │           │
│                    ┌────┴────┐      ┌───────┴──────┐    │
│                    │ Injector │      │  Concrete    │    │
│                    │          │      │  Sender      │    │
│                    │ create() │      │              │    │
│                    └─────────┘      └──────────────┘    │
└─────────────────────────────────────────────────────────┘
```

## Pros
- Decoupling
- Testability (easy mocking)
- Flexibility to swap implementations

## Cons
- More complex setup
- Harder to trace dependencies
- Can lead to configuration hell

## Example
`EmailService` (interface) → `SmtpEmailService` / `SendGridEmailService`, injected into `NotificationService`
