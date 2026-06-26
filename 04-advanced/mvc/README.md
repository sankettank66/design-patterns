# MVC (Model-View-Controller)

## Intent
Separate application into three interconnected components: Model (data + logic), View (presentation), Controller (input handling)

## Flow
User -> Controller -> Model -> View -> User

## Applicability
When you want to separate concerns in UI applications

## Structure
```
+---------+       +------------+       +----------+       +--------+
|  User   | ----> | Controller | ----> |  Model   | ----> |  View  |
+---------+       +------------+       +----------+       +--------+
    ^                                                         |
    +---------------------------------------------------------+
```

## Pros
- Separation of concerns
- Testability
- Parallel development

## Cons
- Added complexity for simple apps
- Tight coupling between view and controller in some implementations

## Example
Todo app - Todo model, TodoController handles CRUD, TodoView renders HTML/console output
