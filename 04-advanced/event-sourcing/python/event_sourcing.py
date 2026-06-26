from __future__ import annotations
from abc import ABC
from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional
import uuid


@dataclass
class Event(ABC):
    aggregate_id: str
    type: str = ""
    timestamp: datetime = field(default_factory=lambda: datetime.now(timezone.utc))
    data: Dict[str, Any] = field(default_factory=dict)


@dataclass
class AccountCreatedEvent(Event):
    owner: str = ""

    def __post_init__(self) -> None:
        self.type = "AccountCreated"
        self.data = {"owner": self.owner}


@dataclass
class MoneyDepositedEvent(Event):
    amount: float = 0.0

    def __post_init__(self) -> None:
        self.type = "MoneyDeposited"
        self.data = {"amount": self.amount}


@dataclass
class MoneyWithdrawnEvent(Event):
    amount: float = 0.0

    def __post_init__(self) -> None:
        self.type = "MoneyWithdrawn"
        self.data = {"amount": self.amount}


class ConcurrencyError(Exception):
    pass


class EventStore:
    def __init__(self) -> None:
        self._store: Dict[str, Dict[str, Any]] = {}

    def save_events(
        self, aggregate_id: str, events: List[Event], expected_version: int
    ) -> None:
        current = self._store.get(aggregate_id)
        actual_version = current["version"] if current else 0

        if actual_version != expected_version:
            raise ConcurrencyError(
                f"Concurrency conflict: expected version {expected_version}, got {actual_version}"
            )

        if current is None:
            self._store[aggregate_id] = {
                "events": list(events),
                "version": len(events),
            }
        else:
            current["events"].extend(events)
            current["version"] += len(events)

    def get_events(self, aggregate_id: str) -> List[Event]:
        entry = self._store.get(aggregate_id)
        return list(entry["events"]) if entry else []


class BankAccount:
    def __init__(self) -> None:
        self._balance: float = 0.0
        self._owner: str = ""
        self._version: int = 0

    @property
    def balance(self) -> float:
        return self._balance

    @property
    def owner(self) -> str:
        return self._owner

    @property
    def version(self) -> int:
        return self._version

    def create(self, owner: str) -> AccountCreatedEvent:
        if self._owner:
            raise RuntimeError("Account already exists")
        event = AccountCreatedEvent(
            aggregate_id=str(uuid.uuid4()), owner=owner
        )
        self._apply(event)
        return event

    def deposit(self, amount: float) -> MoneyDepositedEvent:
        if amount <= 0:
            raise ValueError("Deposit amount must be positive")
        event = MoneyDepositedEvent(
            aggregate_id=self._owner if self._owner else str(uuid.uuid4()),
            amount=amount,
        )
        self._apply(event)
        return event

    def withdraw(self, amount: float) -> MoneyWithdrawnEvent:
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive")
        if amount > self._balance:
            raise RuntimeError("Insufficient funds")
        event = MoneyWithdrawnEvent(
            aggregate_id=self._owner if self._owner else str(uuid.uuid4()),
            amount=amount,
        )
        self._apply(event)
        return event

    def load_from_history(self, events: List[Event]) -> None:
        for event in events:
            self._apply(event)

    def _apply(self, event: Event) -> None:
        if event.type == "AccountCreated":
            self._owner = event.data["owner"]
        elif event.type == "MoneyDeposited":
            self._balance += event.data["amount"]
        elif event.type == "MoneyWithdrawn":
            self._balance -= event.data["amount"]
        self._version += 1
