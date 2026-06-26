from dataclasses import dataclass, field
from datetime import datetime
from typing import Any


@dataclass
class CartItem:
    id: str
    name: str
    quantity: int


@dataclass
class Event:
    type: str
    data: Any
    timestamp: datetime


class CqrsOnly:
    def __init__(self) -> None:
        self._items: dict[str, CartItem] = {}

    def add_item(self, item: CartItem) -> None:
        self._items[item.id] = item

    def remove_item(self, id: str) -> None:
        self._items.pop(id, None)

    def get_cart(self) -> list[CartItem]:
        return list(self._items.values())


class EventSourcingOnly:
    def __init__(self) -> None:
        self._events: list[Event] = []

    def add_item(self, item: CartItem) -> None:
        self._events.append(Event("ItemAdded", item, datetime.now()))

    def remove_item(self, id: str) -> None:
        self._events.append(Event("ItemRemoved", {"id": id}, datetime.now()))

    def get_cart(self) -> list[CartItem]:
        items: dict[str, CartItem] = {}
        for event in self._events:
            if event.type == "ItemAdded":
                item = event.data
                items[item.id] = item
            elif event.type == "ItemRemoved":
                items.pop(event.data["id"], None)
        return list(items.values())


class CqrsWithEventSourcing:
    def __init__(self) -> None:
        self._events: list[Event] = []
        self._read_model: dict[str, CartItem] = {}

    def add_item(self, item: CartItem) -> None:
        self._events.append(Event("ItemAdded", item, datetime.now()))
        self._project()

    def remove_item(self, id: str) -> None:
        self._events.append(Event("ItemRemoved", {"id": id}, datetime.now()))
        self._project()

    def get_cart(self) -> list[CartItem]:
        return list(self._read_model.values())

    def _project(self) -> None:
        self._read_model.clear()
        for event in self._events:
            if event.type == "ItemAdded":
                item = event.data
                self._read_model[item.id] = item
            elif event.type == "ItemRemoved":
                self._read_model.pop(event.data["id"], None)
