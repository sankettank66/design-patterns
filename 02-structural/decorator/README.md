# Decorator Design Pattern

## Intent
Attach additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.

## Also Known As
Wrapper

## Applicability
Use the Decorator pattern when:
- You need to add responsibilities to individual objects, not entire classes
- Subclassing would lead to an explosion of classes to support every combination
- You want to be able to withdraw added responsibilities

## Structure
```
Component
  + operation()
  |
  +--- ConcreteComponent
  |      + operation()
  |
  +--- Decorator (abstract)
  |      - component: Component
  |      + operation()
  |      |
  |      +--- ConcreteDecoratorA
  |      |      + operation()
  |      |      + addedBehavior()
  |      |
  |      +--- ConcreteDecoratorB
  |             + operation()
  |             + addedBehavior()
```

## Pros
- More flexible than static inheritance
- Avoids feature-laden classes high in the hierarchy
- Supports the Open/Closed Principle
- Can compose behaviors by stacking decorators

## Cons
- Lots of small, similar classes
- Harder to debug due to wrapping layers
- Ordering of decorators can matter

## Example
- Coffee shop pricing: a beverage with multiple condiments (milk, mocha, whip)
- Text formatting: adding bold, italic, underline via decorator wrappers
