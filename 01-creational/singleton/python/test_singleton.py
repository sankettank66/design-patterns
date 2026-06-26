import pytest
from singleton import Singleton


def test_get_instance_returns_object() -> None:
    instance = Singleton()
    assert instance is not None
    assert isinstance(instance, Singleton)


def test_single_instance() -> None:
    instance1 = Singleton()
    instance2 = Singleton()
    assert instance1 is instance2


def test_some_business_logic() -> None:
    instance = Singleton()
    result = instance.some_business_logic()
    assert result == "Executing business logic on the singleton instance"
