import pytest
from cqrs import (
    AddItemCommand,
    RemoveItemCommand,
    GetCartQuery,
    GetItemCountQuery,
    WriteModel,
    ReadModel,
    ShoppingCartCommandHandler,
    ShoppingCartQueryHandler,
)


@pytest.fixture
def setup():
    write_model = WriteModel()
    read_model = ReadModel()
    command_handler = ShoppingCartCommandHandler(write_model, read_model)
    query_handler = ShoppingCartQueryHandler(read_model)
    return command_handler, query_handler


class TestShoppingCart:
    def test_add_items_via_command_and_read_via_query(self, setup):
        command_handler, query_handler = setup
        command_handler.handle(AddItemCommand("cart1", "item1", "Apple", 1.5, 2))
        command_handler.handle(AddItemCommand("cart1", "item2", "Banana", 0.5, 3))

        cart = query_handler.handle(GetCartQuery("cart1"))
        assert cart is not None
        assert len(cart.items) == 2
        assert cart.total == 4.5
        assert cart.item_count == 5

    def test_remove_items_via_command_and_read_via_query(self, setup):
        command_handler, query_handler = setup
        command_handler.handle(AddItemCommand("cart1", "item1", "Apple", 1.5, 2))
        command_handler.handle(AddItemCommand("cart1", "item2", "Banana", 0.5, 3))
        command_handler.handle(RemoveItemCommand("cart1", "item1"))

        cart = query_handler.handle(GetCartQuery("cart1"))
        assert len(cart.items) == 1
        assert cart.total == 1.5
        assert cart.item_count == 3

    def test_return_item_count_via_query(self, setup):
        command_handler, query_handler = setup
        command_handler.handle(AddItemCommand("cart1", "item1", "Apple", 1.5, 2))

        count = query_handler.handle(GetItemCountQuery("cart1"))
        assert count == 2

    def test_return_zero_for_nonexistent_cart(self, setup):
        command_handler, query_handler = setup
        count = query_handler.handle(GetItemCountQuery("nonexistent"))
        assert count == 0

    def test_models_consistent_after_multiple_commands(self, setup):
        command_handler, query_handler = setup
        command_handler.handle(AddItemCommand("cart1", "item1", "Apple", 1.5, 2))
        command_handler.handle(AddItemCommand("cart1", "item1", "Apple", 1.5, 3))

        cart = query_handler.handle(GetCartQuery("cart1"))
        assert len(cart.items) == 1
        assert cart.item_count == 5
        assert cart.total == 7.5
