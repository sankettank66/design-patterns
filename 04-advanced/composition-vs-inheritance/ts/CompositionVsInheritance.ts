interface MovementStrategy {
  move(): string;
}

class FlyMovement implements MovementStrategy {
  move(): string {
    return "flying";
  }
}

class SwimMovement implements MovementStrategy {
  move(): string {
    return "swimming";
  }
}

class WalkMovement implements MovementStrategy {
  move(): string {
    return "walking";
  }
}

interface Animal {
  getName(): string;
  performMovement(): string;
}

class BirdInheritance {
  constructor(protected name: string) {}
  fly(): string {
    return `${this.name} is flying`;
  }
}

class EagleInheritance extends BirdInheritance {}
class PenguinInheritance extends BirdInheritance {}

class AnimalComposition implements Animal {
  private movement: MovementStrategy;

  constructor(
    private name: string,
    movement: MovementStrategy,
  ) {
    this.movement = movement;
  }

  getName(): string {
    return this.name;
  }

  performMovement(): string {
    return `${this.name} is ${this.movement.move()}`;
  }

  setMovement(movement: MovementStrategy): void {
    this.movement = movement;
  }
}

class Eagle extends EagleInheritance {
  constructor(name: string) {
    super(name);
  }
}

class Penguin extends PenguinInheritance {
  constructor(name: string) {
    super(name);
  }
}

class EagleComposed {
  private animal: AnimalComposition;
  constructor(name: string) {
    this.animal = new AnimalComposition(name, new FlyMovement());
  }
  move(): string {
    return this.animal.performMovement();
  }
  setMovement(m: MovementStrategy): void {
    this.animal.setMovement(m);
  }
}

class PenguinComposed {
  private animal: AnimalComposition;
  constructor(name: string) {
    this.animal = new AnimalComposition(name, new SwimMovement());
  }
  move(): string {
    return this.animal.performMovement();
  }
  setMovement(m: MovementStrategy): void {
    this.animal.setMovement(m);
  }
}

export {
  MovementStrategy,
  FlyMovement,
  SwimMovement,
  WalkMovement,
  Animal,
  BirdInheritance,
  EagleInheritance,
  PenguinInheritance,
  AnimalComposition,
  Eagle,
  Penguin,
  EagleComposed,
  PenguinComposed,
};
