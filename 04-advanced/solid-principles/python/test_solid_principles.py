import pytest
from solid_principles import (
    Report,
    ReportFormatter,
    ReportRepository,
    Shape,
    Circle,
    Rectangle,
    AreaCalculator,
    RectangleLSP,
    SquareLSP,
)


class TestSRP:
    def test_report_holds_data(self) -> None:
        report = Report("test data")
        assert report.get_data() == "test data"

    def test_report_formatter_works_independently(self) -> None:
        report = Report("hello")
        formatter = ReportFormatter()
        assert formatter.format_html(report) == "<div>hello</div>"

    def test_report_repository_saves_independently(self) -> None:
        report = Report("data")
        repo = ReportRepository()
        repo.save(report)


class TestOCP:
    def test_circle_area(self) -> None:
        circle = Circle(5)
        calc = AreaCalculator()
        assert calc.calculate_area(circle) == 3.14 * 25

    def test_rectangle_area(self) -> None:
        rect = Rectangle(4, 5)
        calc = AreaCalculator()
        assert calc.calculate_area(rect) == 20

    def test_new_shape_without_modification(self) -> None:
        class Triangle(Shape):
            def __init__(self, base: float, height: float) -> None:
                self.base = base
                self.height = height

            def area(self) -> float:
                return 0.5 * self.base * self.height

        triangle = Triangle(4, 3)
        calc = AreaCalculator()
        assert calc.calculate_area(triangle) == 6


class TestLSP:
    def test_rectangle_area(self) -> None:
        rect = RectangleLSP(5, 4)
        assert rect.area() == 20

    def test_square_area(self) -> None:
        square = SquareLSP(5)
        assert square.area() == 25

    def test_substitution(self) -> None:
        shapes = [RectangleLSP(3, 4), SquareLSP(3)]
        areas = [s.area() for s in shapes]
        assert areas == [12, 9]
