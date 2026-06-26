import pytest
from cqrs_vs_event_sourcing import CqrsOnly, EventSourcingOnly, CqrsWithEventSourcing, CartItem


class TestCqrsOnly:
    def test_add_and_remove_items(self) -> None:
        cart = CqrsOnly()
        cart.add_item(CartItem(id="1", name="Book", quantity=1))
        assert len(cart.get_cart()) == 1
        cart.remove_item("1")
        assert len(cart.get_cart()) == 0


class TestEventSourcingOnly:
    def test_rebuild_state_from_events(self) -> None:
        cart = EventSourcingOnly()
        cart.add_item(CartItem(id="1", name="Book", quantity=1))
        cart.add_item(CartItem(id="2", name="Pen", quantity=3))
        assert len(cart.get_cart()) == 2
        cart.remove_item("1")
        items = cart.get_cart()
        assert len(items) == 1
        assert items[0].name == "Pen"


class TestCqrsWithEventSourcing:
    def test_event_log_and_projected_read_model(self) -> None:
        cart = CqrsWithEventSourcing()
        cart.add_item(CartItem(id="1", name="Book", quantity=1))
        assert len(cart.get_cart()) == 1
        cart.add_item(CartItem(id="2", name="Pen", quantity=3))
        assert len(cart.get_cart()) == 2
        cart.remove_item("1")
        items = cart.get_cart()
        assert len(items) == 1
        assert items[0].name == "Pen"
