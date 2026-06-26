# Builder Design Pattern

## Intent
Separate the construction of a complex object from its representation so the same construction process can create different representations.

## Applicability
- When an object needs to be created with many optional parts
- When different representations of an object are needed

## Structure
```
      +-----------+
      |  Director |
      +-----------+
           |
           |  uses
           v
     +------------+          +------------------+
     |  Builder   |<-------- | ConcreteBuilder  |
     +------------+          +------------------+
     | buildPart() |         | buildPart()      |
     | getResult() |         | getResult():Product
     +------------+          +------------------+
                                       |
                                       | creates
                                       v
                                +-----------+
                                |  Product  |
                                +-----------+
```

## Pros
- Fine control over construction
- Reuses construction code
- Isolates complexity

## Cons
- Requires creating a separate ConcreteBuilder for each product type
- Can be verbose

## Example
- Building a Pizza (dough, sauce, toppings, cheese)
- Building a Computer (CPU, RAM, storage, GPU)
