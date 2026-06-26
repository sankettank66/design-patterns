import pytest
from decorator import ConcreteComponent, ConcreteDecoratorA, ConcreteDecoratorB


def test_concrete_component():
    component = ConcreteComponent()
    assert component.operation() == "ConcreteComponent"


def test_decorator_a_wraps():
    component = ConcreteComponent()
    decorator_a = ConcreteDecoratorA(component)
    assert decorator_a.operation() == "ConcreteDecoratorA(ConcreteComponent)"


def test_decorator_b_wraps():
    component = ConcreteComponent()
    decorator_b = ConcreteDecoratorB(component)
    assert decorator_b.operation() == "ConcreteDecoratorB(ConcreteComponent)"


def test_multiple_decorators_stack():
    component = ConcreteComponent()
    decorator_a = ConcreteDecoratorA(component)
    decorator_b = ConcreteDecoratorB(decorator_a)
    assert decorator_b.operation() == "ConcreteDecoratorB(ConcreteDecoratorA(ConcreteComponent))"
