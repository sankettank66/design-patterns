# Proxy Pattern

## Intent
Provide a surrogate or placeholder for another object to control access to it.

## Applicability
- Lazy loading (virtual proxy)
- Access control (protection proxy)
- Logging (logging proxy)
- Caching (cache proxy)

## Structure
```
┌─────────────────────────────────────────────────────┐
│                  «interface»                         │
│                    Subject                           │
├─────────────────────────────────────────────────────┤
│  + request(): string                                │
└─────────────────────────────────────────────────────┘
           ▲                           ▲
           │                           │
           │                           │
┌──────────────────────┐    ┌──────────────────────┐
│     RealSubject      │    │        Proxy         │
├──────────────────────┤    ├──────────────────────┤
│ + request(): string  │    │ - realSubject:       │
│                      │    │   RealSubject        │
│                      │    │ + request(): string  │
└──────────────────────┘    └──────────────────────┘
```

## Types
- **Virtual Proxy**: Delays creation of expensive objects until needed
- **Protection Proxy**: Controls access permissions
- **Remote Proxy**: Represents an object in a different address space
- **Logging Proxy**: Logs requests before delegating
- **Cache Proxy**: Provides temporary storage for expensive operations

## Pros
- Controls access to the real subject
- Supports lazy initialization
- Enables logging and auditing
- Adds functionality without modifying the real subject

## Cons
- Adds indirection between client and real subject
- May increase response time
- Introduces extra complexity
