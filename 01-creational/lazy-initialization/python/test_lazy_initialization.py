import pytest
from lazy_initialization import HeavyResource, LazyLoader


def test_resource_not_created_on_instantiation() -> None:
    loader = LazyLoader()
    assert loader.is_loaded() is False


def test_resource_created_after_access() -> None:
    loader = LazyLoader()
    resource = loader.resource
    assert isinstance(resource, HeavyResource)
    assert loader.is_loaded() is True


def test_same_instance_on_subsequent_access() -> None:
    loader = LazyLoader()
    first = loader.resource
    second = loader.resource
    assert first is second
