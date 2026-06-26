import pytest
from factory_method import ConcreteCreatorA, ConcreteCreatorB, ConcreteProductA, ConcreteProductB


class TestFactoryMethod:
    def test_concrete_creator_a_returns_concrete_product_a(self):
        creator = ConcreteCreatorA()
        product = creator.factory_method()
        assert isinstance(product, ConcreteProductA)

    def test_concrete_creator_b_returns_concrete_product_b(self):
        creator = ConcreteCreatorB()
        product = creator.factory_method()
        assert isinstance(product, ConcreteProductB)

    def test_concrete_creator_a_some_operation(self):
        creator = ConcreteCreatorA()
        assert creator.some_operation() == "Creator: Result from ConcreteProductA"

    def test_concrete_creator_b_some_operation(self):
        creator = ConcreteCreatorB()
        assert creator.some_operation() == "Creator: Result from ConcreteProductB"
