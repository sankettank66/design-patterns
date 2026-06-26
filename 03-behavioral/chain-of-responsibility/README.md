# Chain of Responsibility

## Intent
Avoid coupling the sender of a request to its receiver by giving more than one object a chance to handle the request. Chain the receiving objects and pass the request along until an object handles it.

## Applicability
When more than one object may handle a request, and the handler isn't known in advance.

## Structure
```
       ┌──────────────┐
       │   Handler    │
       ├──────────────┤
       │+setNext(h)   │
       │+handle(req)  │
       └──────┬───────┘
              │
    ┌─────────┴──────────┐
    │   AbstractHandler  │
    ├────────────────────┤
    │# next: Handler     │
    │+setNext(h) Handler │
    └─────────┬──────────┘
              │
    ┌─────────┼──────────┐
    │         │          │
 ┌──┴───┐ ┌──┴───┐ ┌───┴──┐
 │Info  │ │Warn  │ │Error │
 │Handler│ │Handler│ │Handler│
 └──────┘ └──────┘ └──────┘
```

## Pros
- Single Responsibility Principle (SRP)
- Open/Closed Principle (OCP)
- Flexibility in assigning responsibilities
- Decouples sender and receiver

## Cons
- Request may go unhandled
- Hard to debug the chain

## Examples
- Logging levels (INFO, DEBUG, ERROR)
- Middleware pipelines
- Approval workflows
