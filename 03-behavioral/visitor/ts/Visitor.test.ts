import { Circle, Rectangle, AreaCalculator, Drawer } from './Visitor';

describe('AreaCalculator', () => {
  it('calculates circle area', () => {
    const circle = new Circle(5);
    const calc = new AreaCalculator();
    circle.accept(calc);
    expect(calc.area).toBeCloseTo(Math.PI * 25);
  });

  it('calculates rectangle area', () => {
    const rect = new Rectangle(3, 4);
    const calc = new AreaCalculator();
    rect.accept(calc);
    expect(calc.area).toBe(12);
  });
});

describe('Drawer', () => {
  it('draws circle', () => {
    const circle = new Circle(5);
    const drawer = new Drawer();
    circle.accept(drawer);
    expect(drawer.description).toBe('Circle (radius: 5)');
  });

  it('draws rectangle', () => {
    const rect = new Rectangle(3, 4);
    const drawer = new Drawer();
    rect.accept(drawer);
    expect(drawer.description).toBe('Rectangle (3 x 4)');
  });
});

describe('Adding new visitor', () => {
  it('works without modifying shapes', () => {
    class PerimeterCalculator implements import('./Visitor').Visitor {
      perimeter = 0;
      visitCircle(c: Circle): void { this.perimeter = 2 * Math.PI * c.radius; }
      visitRectangle(r: Rectangle): void { this.perimeter = 2 * (r.width + r.height); }
    }

    const shapes = [new Circle(5), new Rectangle(3, 4)];
    const calc = new PerimeterCalculator();
    shapes.forEach(s => s.accept(calc));
    expect(calc.perimeter).toBe(2 * (3 + 4));
  });
});
