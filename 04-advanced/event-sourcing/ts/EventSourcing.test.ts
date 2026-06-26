import { describe, it, expect } from "@jest/globals";
import {
  EventStore,
  BankAccount,
  AccountCreatedEvent,
  MoneyDepositedEvent,
  MoneyWithdrawnEvent,
} from "./EventSourcing";

describe("EventStore", () => {
  it("should store and retrieve events", () => {
    const store = new EventStore();
    const event = new AccountCreatedEvent("acc-1", "Alice");

    store.saveEvents("acc-1", [event], 0);
    const events = store.getEvents("acc-1");

    expect(events).toHaveLength(1);
    expect(events[0].type).toBe("AccountCreated");
    expect((events[0].data as { owner: string }).owner).toBe("Alice");
  });
});

describe("BankAccount", () => {
  it("should rebuild state from event history", () => {
    const events = [
      new AccountCreatedEvent("acc-1", "Alice"),
      new MoneyDepositedEvent("acc-1", 100),
      new MoneyDepositedEvent("acc-1", 50),
      new MoneyWithdrawnEvent("acc-1", 30),
    ];

    const account = new BankAccount();
    account.loadFromHistory(events);

    expect(account.getOwner()).toBe("Alice");
    expect(account.getBalance()).toBe(120);
    expect(account.getVersion()).toBe(4);
  });

  it("should reflect balance after all transactions via event store", () => {
    const store = new EventStore();
    const account = new BankAccount();
    const accountId = "acc-2";

    const createEvent = account.create("Bob");
    store.saveEvents(accountId, [createEvent], 0);

    const deposit1 = account.deposit(200);
    store.saveEvents(accountId, [deposit1], 1);

    const deposit2 = account.deposit(50);
    store.saveEvents(accountId, [deposit2], 2);

    const withdrawal = account.withdraw(30);
    store.saveEvents(accountId, [withdrawal], 3);

    const loadedAccount = new BankAccount();
    loadedAccount.loadFromHistory(store.getEvents(accountId));

    expect(loadedAccount.getBalance()).toBe(220);
    expect(loadedAccount.getOwner()).toBe("Bob");
  });
});
