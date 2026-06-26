interface Prototype {
  clone(): Prototype;
}

abstract class Shape implements Prototype {
  constructor(
    public x: number,
    public y: number,
    public color: string
  ) {}

  abstract clone(): Shape;
  abstract draw(): string;
}

class Rectangle extends Shape {
  constructor(
    x: number,
    y: number,
    color: string,
    public width: number,
    public height: number
  ) {
    super(x, y, color);
  }

  clone(): Rectangle {
    const cloned = Object.create(this);
    cloned.x = this.x;
    cloned.y = this.y;
    cloned.color = this.color;
    cloned.width = this.width;
    cloned.height = this.height;
    return cloned;
  }

  draw(): string {
    return `Rectangle at (${this.x}, ${this.y}) color ${this.color} size ${this.width}x${this.height}`;
  }
}

class Circle extends Shape {
  constructor(
    x: number,
    y: number,
    color: string,
    public radius: number
  ) {
    super(x, y, color);
  }

  clone(): Circle {
    const cloned = Object.create(this);
    cloned.x = this.x;
    cloned.y = this.y;
    cloned.color = this.color;
    cloned.radius = this.radius;
    return cloned;
  }

  draw(): string {
    return `Circle at (${this.x}, ${this.y}) color ${this.color} radius ${this.radius}`;
  }
}

export { Prototype, Shape, Rectangle, Circle };
