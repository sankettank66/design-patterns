import pytest
from strategy import Calculator, AddStrategy, SubtractStrategy, MultiplyStrategy


def test_add_strategy():
    calc = Calculator()
    calc.set_strategy(AddStrategy())
    assert calc.calculate(3, 4) == 7


def test_subtract_strategy():
    calc = Calculator()
    calc.set_strategy(SubtractStrategy())
    assert calc.calculate(10, 3) == 7


def test_multiply_strategy():
    calc = Calculator()
    calc.set_strategy(MultiplyStrategy())
    assert calc.calculate(3, 4) == 12


def test_switch_strategies_at_runtime():
    calc = Calculator()
    calc.set_strategy(AddStrategy())
    assert calc.calculate(5, 3) == 8

    calc.set_strategy(SubtractStrategy())
    assert calc.calculate(5, 3) == 2

    calc.set_strategy(MultiplyStrategy())
    assert calc.calculate(5, 3) == 15


def test_strategy_not_set_raises():
    calc = Calculator()
    with pytest.raises(ValueError, match="Strategy not set"):
        calc.calculate(1, 2)
