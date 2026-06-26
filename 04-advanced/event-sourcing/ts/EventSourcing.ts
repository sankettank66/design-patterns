export interface Event {
  aggregateId: string;
  type: string;
  timestamp: Date;
  data: Record<string, unknown>;
}

export class AccountCreatedEvent implements Event {
  readonly type = "AccountCreated";
  readonly timestamp: Date;
  constructor(
    public readonly aggregateId: string,
    public readonly owner: string,
  ) {
    this.timestamp = new Date();
  }

  get data(): Record<string, unknown> {
    return { owner: this.owner };
  }
}

export class MoneyDepositedEvent implements Event {
  readonly type = "MoneyDeposited";
  readonly timestamp: Date;
  constructor(
    public readonly aggregateId: string,
    public readonly amount: number,
  ) {
    this.timestamp = new Date();
  }

  get data(): Record<string, unknown> {
    return { amount: this.amount };
  }
}

export class MoneyWithdrawnEvent implements Event {
  readonly type = "MoneyWithdrawn";
  readonly timestamp: Date;
  constructor(
    public readonly aggregateId: string,
    public readonly amount: number,
  ) {
    this.timestamp = new Date();
  }

  get data(): Record<string, unknown> {
    return { amount: this.amount };
  }
}

export class ConcurrencyError extends Error {
  constructor(expectedVersion: number, actualVersion: number) {
    super(
      `Concurrency conflict: expected version ${expectedVersion}, got ${actualVersion}`,
    );
  }
}

export class EventStore {
  private store: Map<string, { events: Event[]; version: number }> = new Map();

  saveEvents(
    aggregateId: string,
    events: Event[],
    expectedVersion: number,
  ): void {
    const current = this.store.get(aggregateId);
    const actualVersion = current ? current.version : 0;

    if (actualVersion !== expectedVersion) {
      throw new ConcurrencyError(expectedVersion, actualVersion);
    }

    if (!current) {
      this.store.set(aggregateId, { events: [...events], version: events.length });
    } else {
      current.events.push(...events);
      current.version += events.length;
    }
  }

  getEvents(aggregateId: string): Event[] {
    const entry = this.store.get(aggregateId);
    return entry ? [...entry.events] : [];
  }
}

export class BankAccount {
  private balance: number = 0;
  private owner: string = "";
  private version: number = 0;

  getBalance(): number {
    return this.balance;
  }

  getOwner(): string {
    return this.owner;
  }

  getVersion(): number {
    return this.version;
  }

  create(owner: string): AccountCreatedEvent {
    if (this.owner) {
      throw new Error("Account already exists");
    }
    const event = new AccountCreatedEvent(crypto.randomUUID(), owner);
    this.apply(event);
    return event;
  }

  deposit(amount: number): MoneyDepositedEvent {
    if (amount <= 0) {
      throw new Error("Deposit amount must be positive");
    }
    const event = new MoneyDepositedEvent(
      this.owner ? this.owner : crypto.randomUUID(),
      amount,
    );
    this.apply(event);
    return event;
  }

  withdraw(amount: number): MoneyWithdrawnEvent {
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be positive");
    }
    if (amount > this.balance) {
      throw new Error("Insufficient funds");
    }
    const event = new MoneyWithdrawnEvent(
      this.owner ? this.owner : crypto.randomUUID(),
      amount,
    );
    this.apply(event);
    return event;
  }

  loadFromHistory(events: Event[]): void {
    for (const event of events) {
      this.apply(event);
    }
  }

  private apply(event: Event): void {
    switch (event.type) {
      case "AccountCreated":
        this.owner = (event.data as { owner: string }).owner;
        break;
      case "MoneyDeposited":
        this.balance += (event.data as { amount: number }).amount;
        break;
      case "MoneyWithdrawn":
        this.balance -= (event.data as { amount: number }).amount;
        break;
    }
    this.version++;
  }
}
