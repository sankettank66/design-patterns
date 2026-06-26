import {
  Report,
  ReportFormatter,
  ReportRepository,
  Circle,
  Rectangle,
  AreaCalculator,
  RectangleLSP,
  SquareLSP,
} from "./SolidPrinciples";

describe("SRP - Single Responsibility Principle", () => {
  it("Report should hold data", () => {
    const report = new Report("test data");
    expect(report.getData()).toBe("test data");
  });

  it("ReportFormatter should format report independently", () => {
    const report = new Report("hello");
    const formatter = new ReportFormatter();
    expect(formatter.formatHTML(report)).toBe("<div>hello</div>");
  });

  it("ReportRepository should save report independently", () => {
    const report = new Report("data");
    const repo = new ReportRepository();
    expect(() => repo.save(report)).not.toThrow();
  });
});

describe("OCP - Open/Closed Principle", () => {
  it("should calculate area of a circle", () => {
    const circle = new Circle(5);
    const calc = new AreaCalculator();
    expect(calc.calculateArea(circle)).toBeCloseTo(Math.PI * 25);
  });

  it("should calculate area of a rectangle", () => {
    const rect = new Rectangle(4, 5);
    const calc = new AreaCalculator();
    expect(calc.calculateArea(rect)).toBe(20);
  });

  it("should calculate area without modifying AreaCalculator", () => {
    class Triangle implements import("./SolidPrinciples").Shape {
      constructor(public base: number, public height: number) {}
      area(): number {
        return 0.5 * this.base * this.height;
      }
    }
    const triangle = new Triangle(4, 3);
    const calc = new AreaCalculator();
    expect(calc.calculateArea(triangle)).toBe(6);
  });
});

describe("LSP - Liskov Substitution Principle", () => {
  it("should calculate rectangle area", () => {
    const rect = new RectangleLSP(5, 4);
    expect(rect.area()).toBe(20);
  });

  it("should calculate square area", () => {
    const square = new SquareLSP(5);
    expect(square.area()).toBe(25);
  });

  it("should treat RectangleLSP and SquareLSP as substitutable Polygons", () => {
    const polygons: import("./SolidPrinciples").Polygon[] = [
      new RectangleLSP(3, 4),
      new SquareLSP(3),
    ];
    const areas = polygons.map((p) => p.area());
    expect(areas).toEqual([12, 9]);
  });
});
