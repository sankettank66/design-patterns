import pytest
from adapter import Target, Adaptee, Adapter


def test_adapter_implements_target():
    adaptee = Adaptee()
    adapter = Adapter(adaptee)
    assert isinstance(adapter, Target)


def test_adapter_request_returns_correctly_translated_response():
    adaptee = Adaptee()
    adapter = Adapter(adaptee)

    assert adaptee.specific_request() == "Specific request: €12.99"
    assert adapter.request() == "Adapted: Specific request: €12.99 -> $14.99"


def test_adapter_works_where_target_is_expected():
    adaptee = Adaptee()
    adapter = Adapter(adaptee)

    def client_code(target: Target) -> str:
        return target.request()

    assert client_code(adapter) == "Adapted: Specific request: €12.99 -> $14.99"
