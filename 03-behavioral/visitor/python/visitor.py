from abc import ABC, abstractmethod
import math


class Shape(ABC):
    @abstractmethod
    def accept(self, visitor: "Visitor") -> None:
        pass


class Visitor(ABC):
    @abstractmethod
    def visit_circle(self, circle: "Circle") -> None:
        pass

    @abstractmethod
    def visit_rectangle(self, rectangle: "Rectangle") -> None:
        pass


class Circle(Shape):
    def __init__(self, radius: float) -> None:
        self.radius = radius

    def accept(self, visitor: Visitor) -> None:
        visitor.visit_circle(self)


class Rectangle(Shape):
    def __init__(self, width: float, height: float) -> None:
        self.width = width
        self.height = height

    def accept(self, visitor: Visitor) -> None:
        visitor.visit_rectangle(self)


class AreaCalculator(Visitor):
    def __init__(self) -> None:
        self.area = 0.0

    def visit_circle(self, circle: Circle) -> None:
        self.area = math.pi * circle.radius * circle.radius

    def visit_rectangle(self, rectangle: Rectangle) -> None:
        self.area = rectangle.width * rectangle.height


class Drawer(Visitor):
    def __init__(self) -> None:
        self.description = ""

    def visit_circle(self, circle: Circle) -> None:
        self.description = f"Circle (radius: {circle.radius})"

    def visit_rectangle(self, rectangle: Rectangle) -> None:
        self.description = f"Rectangle ({rectangle.width} x {rectangle.height})"
