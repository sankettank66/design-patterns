from typing import Any, Callable, Dict, List


class Event:
    def __init__(self, type: str, data: Any) -> None:
        self.type = type
        self.data = data


EventHandler = Callable[[Event], None]


class EventBus:
    def __init__(self) -> None:
        self._handlers: Dict[str, List[EventHandler]] = {}

    def on(self, event: str, handler: EventHandler) -> None:
        if event not in self._handlers:
            self._handlers[event] = []
        self._handlers[event].append(handler)

    def emit(self, event: str, data: Any) -> None:
        event_obj = Event(event, data)
        handlers = self._handlers.get(event)
        if handlers:
            for handler in handlers:
                handler(event_obj)

    def off(self, event: str, handler: EventHandler) -> None:
        handlers = self._handlers.get(event)
        if handlers:
            self._handlers[event] = [h for h in handlers if h is not handler]


class OrderPlacedEvent:
    type = "order.placed"

    def __init__(self, order_id: str, amount: float) -> None:
        self.order_id = order_id
        self.amount = amount


class PaymentProcessedEvent:
    type = "payment.processed"

    def __init__(self, transaction_id: str, success: bool) -> None:
        self.transaction_id = transaction_id
        self.success = success


class EmailNotificationHandler:
    def on_order_placed(self, event: Event) -> None:
        print(f"Email: Order {event.data['order_id']} confirmed.")


class InventoryUpdateHandler:
    def on_order_placed(self, event: Event) -> None:
        print(f"Inventory: Reserved stock for order {event.data['order_id']}.")


class OrderService:
    def __init__(self, bus: EventBus) -> None:
        self._bus = bus

    def place_order(self, order_id: str, amount: float) -> None:
        self._bus.emit(OrderPlacedEvent.type, {"order_id": order_id, "amount": amount})
