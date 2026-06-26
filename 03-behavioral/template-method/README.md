# Template Method Pattern

## Intent
Define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps without changing the algorithm's structure.

## Applicability
When you want to implement the invariant parts of an algorithm once and leave the variant parts to subclasses.

## Structure
```
AbstractClass
+----------------------+
| templateMethod()     |<--- calls primitive operations
| primitiveOperation1()|
| primitiveOperation2()|
+----------------------+
          ^
          |
ConcreteClass
+----------------------+
| primitiveOperation1()|
| primitiveOperation2()|
+----------------------+
```

## Pros
- Code reuse (common algorithm in base class)
- Enforces algorithm structure
- Hook operations for optional overriding
- Inversion of control (Hollywood principle)

## Cons
- Violates LSP if steps are overridden incorrectly
- Harder to understand complex templates with many steps
- Subclasses may need to know about the base algorithm

## Example
- Data mining: PDF, CSV, Excel all follow: open -> parse -> transform -> save
- Beverage preparation: tea vs coffee (boil water, brew, pour, add condiments)
