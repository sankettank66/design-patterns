# Strategy Pattern

## Intent
Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.

## Also Known As
Policy

## Applicability
- Many related classes differ only in their behavior
- You need different variants of an algorithm
- A class defines many behaviors appearing as multiple conditional statements

## Structure
```
┌──────────────────┐         ┌───────────────────────────────┐
│     Context      │         │        <<interface>>          │
│──────────────────│         │          Strategy              │
│ - strategy: IStr │────────>│───────────────────────────────│
│──────────────────│         │ + execute(a, b): number       │
│ + setStrategy(s) │         └───────────────┬───────────────┘
│ + calculate(a,b) │                         │
└──────────────────┘         ┌───────────────┼───────────────┐
                             │               │               │
                    ┌────────┴───┐   ┌───────┴──────┐ ┌─────┴─────────┐
                    │AddStrategy │   │SubStrategy   │ │MultiplyStrategy│
                    │────────────│   │──────────────│ │───────────────│
                    │+ execute() │   │+ execute()   │ │+ execute()    │
                    └────────────┘   └──────────────┘ └───────────────┘
```

## Pros & Cons

| Pros | Cons |
|------|------|
| Open/Closed Principle – new strategies without changing context | Client must know about different strategies |
| Avoids conditional statements | Increased number of objects |
| Swaps algorithms at runtime | Overhead if strategy is stateless |

## Example
- Payment processing: credit card, PayPal, cryptocurrency
- Sorting algorithms: quicksort, mergesort, heapsort
- Compression: zip, gzip, bzip2
