interface CartItem {
  id: string;
  name: string;
  quantity: number;
}

interface Event {
  type: string;
  data: unknown;
  timestamp: Date;
}

class CqrsOnly {
  private items = new Map<string, CartItem>();

  addItem(item: CartItem): void {
    this.items.set(item.id, item);
  }

  removeItem(id: string): void {
    this.items.delete(id);
  }

  getCart(): CartItem[] {
    return Array.from(this.items.values());
  }
}

class EventSourcingOnly {
  private events: Event[] = [];

  addItem(item: CartItem): void {
    this.events.push({ type: 'ItemAdded', data: item, timestamp: new Date() });
  }

  removeItem(id: string): void {
    this.events.push({ type: 'ItemRemoved', data: { id }, timestamp: new Date() });
  }

  getCart(): CartItem[] {
    const items = new Map<string, CartItem>();
    for (const event of this.events) {
      if (event.type === 'ItemAdded') {
        const item = event.data as CartItem;
        items.set(item.id, item);
      } else if (event.type === 'ItemRemoved') {
        const { id } = event.data as { id: string };
        items.delete(id);
      }
    }
    return Array.from(items.values());
  }
}

class CqrsWithEventSourcing {
  private events: Event[] = [];
  private readModel = new Map<string, CartItem>();

  addItem(item: CartItem): void {
    this.events.push({ type: 'ItemAdded', data: item, timestamp: new Date() });
    this.project();
  }

  removeItem(id: string): void {
    this.events.push({ type: 'ItemRemoved', data: { id }, timestamp: new Date() });
    this.project();
  }

  getCart(): CartItem[] {
    return Array.from(this.readModel.values());
  }

  private project(): void {
    this.readModel.clear();
    for (const event of this.events) {
      if (event.type === 'ItemAdded') {
        const item = event.data as CartItem;
        this.readModel.set(item.id, item);
      } else if (event.type === 'ItemRemoved') {
        const { id } = event.data as { id: string };
        this.readModel.delete(id);
      }
    }
  }
}

export { CqrsOnly, EventSourcingOnly, CqrsWithEventSourcing };
export type { CartItem, Event };
