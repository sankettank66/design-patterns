import copy
from abc import ABC, abstractmethod
from typing import Any


class Prototype(ABC):
    @abstractmethod
    def clone(self) -> Any:
        pass


class Shape(Prototype):
    def __init__(self, x: int, y: int, color: str) -> None:
        self.x = x
        self.y = y
        self.color = color

    @abstractmethod
    def draw(self) -> str:
        pass


class Rectangle(Shape):
    def __init__(self, x: int, y: int, color: str, width: int, height: int) -> None:
        super().__init__(x, y, color)
        self.width = width
        self.height = height

    def clone(self) -> "Rectangle":
        return copy.deepcopy(self)

    def draw(self) -> str:
        return f"Rectangle at ({self.x}, {self.y}) color {self.color} size {self.width}x{self.height}"


class Circle(Shape):
    def __init__(self, x: int, y: int, color: str, radius: int) -> None:
        super().__init__(x, y, color)
        self.radius = radius

    def clone(self) -> "Circle":
        return copy.deepcopy(self)

    def draw(self) -> str:
        return f"Circle at ({self.x}, {self.y}) color {self.color} radius {self.radius}"
