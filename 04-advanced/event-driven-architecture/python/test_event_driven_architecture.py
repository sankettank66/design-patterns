import unittest
from unittest.mock import MagicMock, patch
from event_driven_architecture import EventBus, OrderPlacedEvent


class TestEventDrivenArchitecture(unittest.TestCase):
    def setUp(self) -> None:
        self.bus = EventBus()

    def test_handlers_invoked_when_event_emitted(self) -> None:
        handler1 = MagicMock()
        handler2 = MagicMock()

        self.bus.on(OrderPlacedEvent.type, handler1)
        self.bus.on(OrderPlacedEvent.type, handler2)

        self.bus.emit(OrderPlacedEvent.type, {"order_id": "123", "amount": 99.99})

        handler1.assert_called_once()
        handler2.assert_called_once()

    def test_handlers_not_invoked_for_unrelated_events(self) -> None:
        handler = MagicMock()

        self.bus.on("order.shipped", handler)
        self.bus.emit(OrderPlacedEvent.type, {"order_id": "123", "amount": 99.99})

        handler.assert_not_called()

    def test_handler_can_be_removed(self) -> None:
        handler = MagicMock()

        self.bus.on(OrderPlacedEvent.type, handler)
        self.bus.off(OrderPlacedEvent.type, handler)
        self.bus.emit(OrderPlacedEvent.type, {"order_id": "123", "amount": 99.99})

        handler.assert_not_called()


if __name__ == "__main__":
    unittest.main()
