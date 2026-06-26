from abc import ABC, abstractmethod
from typing import List


# ============================================================
# 1. SRP - Single Responsibility Principle
# ============================================================

# ❌ VIOLATION: One class has multiple responsibilities
class ReportViolation:
    def __init__(self, data: str) -> None:
        self.data = data

    def format_html(self) -> str:
        return f"<div>{self.data}</div>"

    def save_to_file(self) -> None:
        print(f"Saving {self.data} to file")


# ✅ FOLLOWING: Separate classes with single responsibilities
class Report:
    def __init__(self, data: str) -> None:
        self.data = data

    def get_data(self) -> str:
        return self.data


class ReportFormatter:
    def format_html(self, report: Report) -> str:
        return f"<div>{report.get_data()}</div>"


class ReportRepository:
    def save(self, report: Report) -> None:
        print(f'Saving "{report.get_data()}" to file')


# ============================================================
# 2. OCP - Open/Closed Principle
# ============================================================

# ❌ VIOLATION: Using if/else to calculate area for each shape
class AreaCalculatorViolation:
    def calculate_area(self, shape: dict) -> float:
        if shape["type"] == "circle":
            return 3.14 * shape["radius"] ** 2
        elif shape["type"] == "rectangle":
            return shape["width"] * shape["height"]
        raise ValueError("Unknown shape")


# ✅ FOLLOWING: Polymorphic shapes - open for extension
class Shape(ABC):
    @abstractmethod
    def area(self) -> float:
        pass


class Circle(Shape):
    def __init__(self, radius: float) -> None:
        self.radius = radius

    def area(self) -> float:
        return 3.14 * self.radius ** 2


class Rectangle(Shape):
    def __init__(self, width: float, height: float) -> None:
        self.width = width
        self.height = height

    def area(self) -> float:
        return self.width * self.height


class AreaCalculator:
    def calculate_area(self, shape: Shape) -> float:
        return shape.area()


# ============================================================
# 3. LSP - Liskov Substitution Principle
# ============================================================

# ❌ VIOLATION: Square extends Rectangle, breaks behavior
class RectangleViolation:
    def __init__(self, w: float, h: float) -> None:
        self.w = w
        self.h = h

    def set_width(self, w: float) -> None:
        self.w = w

    def set_height(self, h: float) -> None:
        self.h = h

    def area(self) -> float:
        return self.w * self.h


class SquareViolation(RectangleViolation):
    def set_width(self, w: float) -> None:
        self.w = w
        self.h = w

    def set_height(self, h: float) -> None:
        self.h = h
        self.w = h


def resize_rectangle_violation(rect: RectangleViolation) -> None:
    rect.set_width(5)
    rect.set_height(4)


# ✅ FOLLOWING: Proper design - Rectangle and Square are separate
class Polygon(ABC):
    @abstractmethod
    def area(self) -> float:
        pass


class RectangleLSP(Polygon):
    def __init__(self, width: float, height: float) -> None:
        self.width = width
        self.height = height

    def area(self) -> float:
        return self.width * self.height


class SquareLSP(Polygon):
    def __init__(self, side: float) -> None:
        self.side = side

    def area(self) -> float:
        return self.side ** 2


# ============================================================
# 4. ISP - Interface Segregation Principle
# ============================================================

# ❌ VIOLATION: Fat interface forces unnecessary implementations
class WorkerViolation(ABC):
    @abstractmethod
    def work(self) -> None:
        pass

    @abstractmethod
    def eat(self) -> None:
        pass


class HumanWorkerViolation(WorkerViolation):
    def work(self) -> None:
        print("Human working")

    def eat(self) -> None:
        print("Human eating")


class RobotWorkerViolation(WorkerViolation):
    def work(self) -> None:
        print("Robot working")

    def eat(self) -> None:
        raise RuntimeError("Robot does not eat")


# ✅ FOLLOWING: Segregated interfaces
class Workable(ABC):
    @abstractmethod
    def work(self) -> None:
        pass


class Eatable(ABC):
    @abstractmethod
    def eat(self) -> None:
        pass


class HumanWorker(Workable, Eatable):
    def work(self) -> None:
        print("Human working")

    def eat(self) -> None:
        print("Human eating")


class RobotWorker(Workable):
    def work(self) -> None:
        print("Robot working")


# ============================================================
# 5. DIP - Dependency Inversion Principle
# ============================================================

# ❌ VIOLATION: High-level depends directly on low-level
class MySQLDatabaseViolation:
    def save(self, data: str) -> None:
        print(f'Saving "{data}" to MySQL')


class UserServiceViolation:
    def __init__(self) -> None:
        self.db = MySQLDatabaseViolation()

    def save_user(self, name: str) -> None:
        self.db.save(name)


# ✅ FOLLOWING: Both depend on abstraction
class Database(ABC):
    @abstractmethod
    def save(self, data: str) -> None:
        pass


class MySQLDatabase(Database):
    def save(self, data: str) -> None:
        print(f'Saving "{data}" to MySQL')


class PostgreSQLDatabase(Database):
    def save(self, data: str) -> None:
        print(f'Saving "{data}" to PostgreSQL')


class UserService:
    def __init__(self, db: Database) -> None:
        self.db = db

    def save_user(self, name: str) -> None:
        self.db.save(name)
