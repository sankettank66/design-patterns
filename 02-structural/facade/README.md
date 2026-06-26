# Facade Design Pattern

## Intent
Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.

## Applicability
- When you want to provide a simple interface to a complex subsystem
- To decouple clients from subsystem components, reducing dependencies

## Structure
```
┌─────────────────────────────┐
│         Client              │
└──────────┬──────────────────┘
           │
           │   high-level methods
           ▼
┌─────────────────────────────┐
│    HomeTheaterFacade        │
│  + watchMovie(movie)        │
│  + endMovie()               │
├─────────────────────────────┤
│ - amplifier: Amplifier      │
│ - dvdPlayer: DvdPlayer      │
│ - projector: Projector      │
│ - screen: Screen            │
│ - lights: TheaterLights     │
└──┬──────┬──────┬──────┬─────┘
   │      │      │      │
   ▼      ▼      ▼      ▼
┌────┐ ┌────┐ ┌────┐ ┌────┐
│Ampl│ │DVD │ │Proj│ │Lights│
│ifier│ │Play│ │ecto│ │     │
└────┘ └────┘ └────┘ └────┘
```

## Pros
- Simplifies client usage by hiding subsystem complexity
- Reduces dependencies between client and subsystem
- Improves code readability and maintainability

## Cons
- Can become a god object if overused
- May hide important functionality that advanced clients need

## Example
Home theater system: amplifier, DVD player, projector, screen, and lights all controlled by a single "watch movie" button.
