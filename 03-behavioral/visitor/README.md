# Visitor Pattern

## Intent
Represent an operation to be performed on the elements of an object structure. Visitor lets you define a new operation without changing the classes of the elements on which it operates.

## Applicability
- When you need to add operations to object structures without modifying them
- When operations are unrelated and would clutter element classes
- When element classes are stable but operations change frequently

## Structure
```
        +-------------+          +-------------------+
        | <<interface>>|          | <<interface>>     |
        |   Visitor   |          |      Shape        |
        +-------------+          +-------------------+
        | +visitCircle()|        | +accept(v)        |
        | +visitRect() |        +-------------------+
        +------+------+                 ^
               |                        |
    +----------+----------+     +-------+--------+
    |                     |     |                |
+---+----+          +----+---+ |  +---+---+  +--+-----+
|AreaCalc|          | Drawer | |  | Circle|  |Rectangle|
+--------+          +--------+ |  +-------+  +---------+
                               |  |+accept|  |+accept |
                               |  +-------+  +---------+
                               +---implements--+
                                        |
          visitor.accept(concreteVisitor)
```

## Pros
- Open/Closed Principle: add new operations without modifying element classes
- Accumulates state across elements
- Related operations grouped in one class

## Cons
- Adding new element types is hard (must update all visitors)
- Breaks encapsulation if elements expose too much
- Can be complex for simple hierarchies

## Examples
- AST node operations (typechecking, code generation, optimization)
- File system operations (archive, search, report generation)
- UI component serialization (XML, JSON, YAML)
