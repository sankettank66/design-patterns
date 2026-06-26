from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Any, Optional


class Command(ABC):
    pass


@dataclass
class AddItemCommand(Command):
    cart_id: str
    item_id: str
    name: str
    price: float
    quantity: int

    def __post_init__(self):
        self.type = "AddItem"


@dataclass
class RemoveItemCommand(Command):
    cart_id: str
    item_id: str

    def __post_init__(self):
        self.type = "RemoveItem"


class CommandHandler(ABC):
    @abstractmethod
    def handle(self, command: Command) -> None:
        ...


class Query(ABC):
    pass


@dataclass
class GetCartQuery(Query):
    cart_id: str

    def __post_init__(self):
        self.type = "GetCart"


@dataclass
class GetItemCountQuery(Query):
    cart_id: str

    def __post_init__(self):
        self.type = "GetItemCount"


class QueryHandler(ABC):
    @abstractmethod
    def handle(self, query: Query) -> Any:
        ...


@dataclass
class WriteCartItem:
    item_id: str
    name: str
    price: float
    quantity: int


@dataclass
class ReadCartItem:
    item_id: str
    name: str
    total_price: float
    quantity: int


@dataclass
class ReadCart:
    cart_id: str
    items: list
    total: float
    item_count: int


class WriteModel:
    def __init__(self):
        self._carts: dict[str, list[WriteCartItem]] = {}

    def get_cart(self, cart_id: str) -> list[WriteCartItem]:
        if cart_id not in self._carts:
            self._carts[cart_id] = []
        return self._carts[cart_id]

    def add_item(self, cart_id: str, item: WriteCartItem) -> None:
        items = self.get_cart(cart_id)
        existing = next((i for i in items if i.item_id == item.item_id), None)
        if existing:
            existing.quantity += item.quantity
        else:
            items.append(item)

    def remove_item(self, cart_id: str, item_id: str) -> None:
        items = self.get_cart(cart_id)
        self._carts[cart_id] = [i for i in items if i.item_id != item_id]


class ReadModel:
    def __init__(self):
        self._carts: dict[str, ReadCart] = {}

    def get_cart(self, cart_id: str) -> Optional[ReadCart]:
        return self._carts.get(cart_id)

    def update_cart(self, cart_id: str, items: list[WriteCartItem]) -> None:
        read_items = [
            ReadCartItem(
                item_id=i.item_id,
                name=i.name,
                total_price=i.price * i.quantity,
                quantity=i.quantity,
            )
            for i in items
        ]
        total = sum(i.total_price for i in read_items)
        item_count = sum(i.quantity for i in read_items)
        self._carts[cart_id] = ReadCart(
            cart_id=cart_id, items=read_items, total=total, item_count=item_count
        )


class ShoppingCartCommandHandler(CommandHandler):
    def __init__(self, write_model: WriteModel, read_model: ReadModel):
        self._write_model = write_model
        self._read_model = read_model

    def handle(self, command: Command) -> None:
        if isinstance(command, AddItemCommand):
            self._write_model.add_item(
                command.cart_id,
                WriteCartItem(
                    item_id=command.item_id,
                    name=command.name,
                    price=command.price,
                    quantity=command.quantity,
                ),
            )
        elif isinstance(command, RemoveItemCommand):
            self._write_model.remove_item(command.cart_id, command.item_id)
        self._read_model.update_cart(
            command.cart_id, self._write_model.get_cart(command.cart_id)
        )


class ShoppingCartQueryHandler(QueryHandler):
    def __init__(self, read_model: ReadModel):
        self._read_model = read_model

    def handle(self, query: Query) -> Any:
        if isinstance(query, GetCartQuery):
            return self._read_model.get_cart(query.cart_id)
        if isinstance(query, GetItemCountQuery):
            cart = self._read_model.get_cart(query.cart_id)
            return cart.item_count if cart else 0
