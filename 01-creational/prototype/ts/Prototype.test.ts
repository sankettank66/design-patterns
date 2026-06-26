import { Rectangle, Circle } from './Prototype';

describe('Prototype Pattern', () => {
  test('clone creates a different object, not same reference', () => {
    const rect = new Rectangle(0, 0, 'red', 10, 20);
    const cloned = rect.clone();
    expect(cloned).not.toBe(rect);
  });

  test('cloned object has same properties as original', () => {
    const circle = new Circle(5, 5, 'blue', 15);
    const cloned = circle.clone();
    expect(cloned.x).toBe(circle.x);
    expect(cloned.y).toBe(circle.y);
    expect(cloned.color).toBe(circle.color);
    expect(cloned.radius).toBe(circle.radius);
    expect(cloned.draw()).toBe(circle.draw());
  });

  test('modifying clone does not affect original', () => {
    const rect = new Rectangle(1, 2, 'green', 30, 40);
    const cloned = rect.clone();
    cloned.x = 99;
    cloned.color = 'yellow';
    expect(rect.x).toBe(1);
    expect(rect.color).toBe('green');
    expect(cloned.x).toBe(99);
    expect(cloned.color).toBe('yellow');
  });
});
