# Abstract Factory

## Intent
Provide an interface for creating families of related or dependent objects without specifying their concrete classes.

## Applicability
- When a system should be independent of how its products are created, composed, and represented
- When a system should be configured with one of multiple families of products
- When a family of related product objects is designed to be used together, and you need to enforce this constraint
- When you want to provide a class library of products and reveal only their interfaces, not their implementations

## Structure
```
                    +------------------+       +----------------------+
                    |  AbstractFactory |       |   AbstractProductA   |
                    +------------------+       +----------------------+
                    | createProductA() |       | + operationA()       |
                    | createProductB() |       +----------------------+
                    +--------+---------+                ^
                             |                          |
               +-------------+-------------+            |
               |                         |              |
    +------------------+      +------------------+     |
    | ConcreteFactory1 |      | ConcreteFactory2 |     |
    +------------------+      +------------------+     |
    | createProductA() |      | createProductA() |     |
    | createProductB() |      | createProductB() |     |
    +--------+---------+      +--------+---------+     |
             |                         |               |
             v                         v               |
    +------------------+      +------------------+     |
    |  ProductA1       |      |  ProductA2       |     |
    +------------------+      +------------------+     |
    | + operationA()   |      | + operationA()   |     |
    +------------------+      +------------------+     |
                                                       |
    +------------------+      +------------------+     |
    |  ProductB1       |      |  ProductB2       |     |
    +------------------+      +------------------+     |
    | + operationB()   |      | + operationB()   |     |
    +------------------+      +------------------+     |
             |                         |               |
             +-------------------------+---------------+
                                       |
                            +----------------------+
                            |   AbstractProductB   |
                            +----------------------+
                            | + operationB()       |
                            +----------------------+
```

## Pros and Cons

### Pros
- Consistency among products: products from the same family are designed to work together
- Isolates concrete classes: client code works with interfaces, not implementations
- Easy to exchange product families: change the factory to get a different family
- Promotes loose coupling between client and concrete products

### Cons
- Hard to extend with new product types: adding a new product requires changing the AbstractFactory interface and all subclasses
- Can result in many interfaces and classes, increasing complexity
- Overkill for simple scenarios where a simple factory method would suffice

## Example
A UI toolkit that needs to support multiple look-and-feel standards (Windows, macOS). The Abstract Factory creates families of related UI widgets (buttons, checkboxes, scrollbars) that are consistent for a given platform.
