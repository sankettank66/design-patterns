// ============================================================
// 1. SRP - Single Responsibility Principle
// ============================================================

// ❌ VIOLATION: One class has multiple responsibilities
class ReportViolation {
  constructor(private data: string) {}

  getData(): string {
    return this.data;
  }

  formatHTML(): string {
    return `<div>${this.data}</div>`;
  }

  saveToFile(): void {
    console.log(`Saving ${this.data} to file`);
  }
}

// ✅ FOLLOWING: Separate classes with single responsibilities
class Report {
  constructor(private data: string) {}

  getData(): string {
    return this.data;
  }
}

class ReportFormatter {
  formatHTML(report: Report): string {
    return `<div>${report.getData()}</div>`;
  }
}

class ReportRepository {
  save(report: Report): void {
    console.log(`Saving "${report.getData()}" to file`);
  }
}

// ============================================================
// 2. OCP - Open/Closed Principle
// ============================================================

// ❌ VIOLATION: Using if/else to calculate area for each shape
class AreaCalculatorViolation {
  calculateArea(shape: any): number {
    if (shape.type === "circle") {
      return Math.PI * shape.radius ** 2;
    } else if (shape.type === "rectangle") {
      return shape.width * shape.height;
    }
    throw new Error("Unknown shape");
  }
}

// ✅ FOLLOWING: Polymorphic shapes - open for extension
interface Shape {
  area(): number;
}

class Circle implements Shape {
  constructor(public radius: number) {}

  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle implements Shape {
  constructor(public width: number, public height: number) {}

  area(): number {
    return this.width * this.height;
  }
}

class AreaCalculator {
  calculateArea(shape: Shape): number {
    return shape.area();
  }
}

// ============================================================
// 3. LSP - Liskov Substitution Principle
// ============================================================

// ❌ VIOLATION: Square extends Rectangle, breaks behavior
class RectangleViolation {
  constructor(protected w: number, protected h: number) {}

  setWidth(w: number): void {
    this.w = w;
  }

  setHeight(h: number): void {
    this.h = h;
  }

  area(): number {
    return this.w * this.h;
  }
}

class SquareViolation extends RectangleViolation {
  setWidth(w: number): void {
    this.w = w;
    this.h = w;
  }

  setHeight(h: number): void {
    this.h = h;
    this.w = h;
  }
}

function resizeRectangleViolation(rect: RectangleViolation): void {
  rect.setWidth(5);
  rect.setHeight(4);
  // Expects area = 20, but for SquareViolation gets 16
}

// ✅ FOLLOWING: Proper design - Rectangle and Square are separate
interface Polygon {
  area(): number;
}

class RectangleLSP implements Polygon {
  constructor(private width: number, private height: number) {}

  area(): number {
    return this.width * this.height;
  }
}

class SquareLSP implements Polygon {
  constructor(private side: number) {}

  area(): number {
    return this.side ** 2;
  }
}

// ============================================================
// 4. ISP - Interface Segregation Principle
// ============================================================

// ❌ VIOLATION: Fat interface forces unnecessary implementations
interface WorkerViolation {
  work(): void;
  eat(): void;
}

class HumanWorkerViolation implements WorkerViolation {
  work(): void {
    console.log("Human working");
  }

  eat(): void {
    console.log("Human eating");
  }
}

class RobotWorkerViolation implements WorkerViolation {
  work(): void {
    console.log("Robot working");
  }

  eat(): void {
    throw new Error("Robot does not eat");
  }
}

// ✅ FOLLOWING: Segregated interfaces
interface Workable {
  work(): void;
}

interface Eatable {
  eat(): void;
}

class HumanWorker implements Workable, Eatable {
  work(): void {
    console.log("Human working");
  }

  eat(): void {
    console.log("Human eating");
  }
}

class RobotWorker implements Workable {
  work(): void {
    console.log("Robot working");
  }
}

// ============================================================
// 5. DIP - Dependency Inversion Principle
// ============================================================

// ❌ VIOLATION: High-level depends directly on low-level
class MySQLDatabaseViolation {
  save(data: string): void {
    console.log(`Saving "${data}" to MySQL`);
  }
}

class UserServiceViolation {
  private db = new MySQLDatabaseViolation();

  saveUser(name: string): void {
    this.db.save(name);
  }
}

// ✅ FOLLOWING: Both depend on abstraction
interface Database {
  save(data: string): void;
}

class MySQLDatabase implements Database {
  save(data: string): void {
    console.log(`Saving "${data}" to MySQL`);
  }
}

class PostgreSQLDatabase implements Database {
  save(data: string): void {
    console.log(`Saving "${data}" to PostgreSQL`);
  }
}

class UserService {
  constructor(private db: Database) {}

  saveUser(name: string): void {
    this.db.save(name);
  }
}

export {
  Report,
  ReportFormatter,
  ReportRepository,
  Circle,
  Rectangle,
  AreaCalculator,
  Polygon,
  RectangleLSP,
  SquareLSP,
  Workable,
  Eatable,
  HumanWorker,
  RobotWorker,
  Database,
  MySQLDatabase,
  PostgreSQLDatabase,
  UserService,
};
