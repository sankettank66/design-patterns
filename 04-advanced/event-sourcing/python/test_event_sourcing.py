import pytest
from event_sourcing import (
    EventStore,
    BankAccount,
    AccountCreatedEvent,
    MoneyDepositedEvent,
    MoneyWithdrawnEvent,
)


class TestEventStore:
    def test_store_and_retrieve_events(self) -> None:
        store = EventStore()
        event = AccountCreatedEvent(aggregate_id="acc-1", owner="Alice")

        store.save_events("acc-1", [event], 0)
        events = store.get_events("acc-1")

        assert len(events) == 1
        assert events[0].type == "AccountCreated"
        assert events[0].data["owner"] == "Alice"


class TestBankAccount:
    def test_rebuild_state_from_event_history(self) -> None:
        events = [
            AccountCreatedEvent(aggregate_id="acc-1", owner="Alice"),
            MoneyDepositedEvent(aggregate_id="acc-1", amount=100),
            MoneyDepositedEvent(aggregate_id="acc-1", amount=50),
            MoneyWithdrawnEvent(aggregate_id="acc-1", amount=30),
        ]

        account = BankAccount()
        account.load_from_history(events)

        assert account.owner == "Alice"
        assert account.balance == 120
        assert account.version == 4

    def test_balance_reflects_all_transactions_via_store(self) -> None:
        store = EventStore()
        account = BankAccount()
        account_id = "acc-2"

        create_event = account.create("Bob")
        store.save_events(account_id, [create_event], 0)

        deposit1 = account.deposit(200)
        store.save_events(account_id, [deposit1], 1)

        deposit2 = account.deposit(50)
        store.save_events(account_id, [deposit2], 2)

        withdrawal = account.withdraw(30)
        store.save_events(account_id, [withdrawal], 3)

        loaded_account = BankAccount()
        loaded_account.load_from_history(store.get_events(account_id))

        assert loaded_account.balance == 220
        assert loaded_account.owner == "Bob"
