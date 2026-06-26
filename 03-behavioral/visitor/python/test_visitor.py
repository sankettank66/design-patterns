import math
import pytest
from visitor import Circle, Rectangle, AreaCalculator, Drawer, Visitor


class TestAreaCalculator:
    def test_circle_area(self):
        circle = Circle(5)
        calc = AreaCalculator()
        circle.accept(calc)
        assert calc.area == pytest.approx(math.pi * 25)

    def test_rectangle_area(self):
        rect = Rectangle(3, 4)
        calc = AreaCalculator()
        rect.accept(calc)
        assert calc.area == 12


class TestDrawer:
    def test_draws_circle(self):
        circle = Circle(5)
        drawer = Drawer()
        circle.accept(drawer)
        assert drawer.description == "Circle (radius: 5)"

    def test_draws_rectangle(self):
        rect = Rectangle(3, 4)
        drawer = Drawer()
        rect.accept(drawer)
        assert drawer.description == "Rectangle (3 x 4)"


class TestNewVisitor:
    def test_new_visitor_without_modifying_shapes(self):
        class PerimeterCalculator(Visitor):
            def __init__(self):
                self.perimeter = 0.0

            def visit_circle(self, circle: Circle) -> None:
                self.perimeter = 2 * math.pi * circle.radius

            def visit_rectangle(self, rectangle: Rectangle) -> None:
                self.perimeter = 2 * (rectangle.width + rectangle.height)

        shapes = [Circle(5), Rectangle(3, 4)]
        calc = PerimeterCalculator()
        for s in shapes:
            s.accept(calc)
        assert calc.perimeter == 14
