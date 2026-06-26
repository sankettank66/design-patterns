interface Shape {
  accept(visitor: Visitor): void;
}

interface Visitor {
  visitCircle(circle: Circle): void;
  visitRectangle(rectangle: Rectangle): void;
}

class Circle implements Shape {
  constructor(public radius: number) {}

  accept(visitor: Visitor): void {
    visitor.visitCircle(this);
  }
}

class Rectangle implements Shape {
  constructor(public width: number, public height: number) {}

  accept(visitor: Visitor): void {
    visitor.visitRectangle(this);
  }
}

class AreaCalculator implements Visitor {
  area = 0;

  visitCircle(circle: Circle): void {
    this.area = Math.PI * circle.radius * circle.radius;
  }

  visitRectangle(rectangle: Rectangle): void {
    this.area = rectangle.width * rectangle.height;
  }
}

class Drawer implements Visitor {
  description = '';

  visitCircle(circle: Circle): void {
    this.description = `Circle (radius: ${circle.radius})`;
  }

  visitRectangle(rectangle: Rectangle): void {
    this.description = `Rectangle (${rectangle.width} x ${rectangle.height})`;
  }
}

export { Shape, Visitor, Circle, Rectangle, AreaCalculator, Drawer };
