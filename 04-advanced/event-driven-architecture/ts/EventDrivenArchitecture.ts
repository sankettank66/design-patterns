export interface Event {
  type: string;
  data: any;
}

export type EventHandler = (event: Event) => void;

export class EventBus {
  private handlers = new Map<string, EventHandler[]>();

  on(event: string, handler: EventHandler): void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, []);
    }
    this.handlers.get(event)!.push(handler);
  }

  emit(event: string, data: any): void {
    const eventObj: Event = { type: event, data };
    const handlers = this.handlers.get(event);
    if (handlers) {
      handlers.forEach(handler => handler(eventObj));
    }
  }

  off(event: string, handler: EventHandler): void {
    const handlers = this.handlers.get(event);
    if (handlers) {
      this.handlers.set(event, handlers.filter(h => h !== handler));
    }
  }
}

export class OrderPlacedEvent {
  static readonly type = 'order.placed';
  constructor(public readonly orderId: string, public readonly amount: number) {}
}

export class PaymentProcessedEvent {
  static readonly type = 'payment.processed';
  constructor(public readonly transactionId: string, public readonly success: boolean) {}
}

export class EmailNotificationHandler {
  onOrderPlaced(event: Event): void {
    console.log(`Email: Order ${event.data.orderId} confirmed.`);
  }
}

export class InventoryUpdateHandler {
  onOrderPlaced(event: Event): void {
    console.log(`Inventory: Reserved stock for order ${event.data.orderId}.`);
  }
}

export class OrderService {
  constructor(private bus: EventBus) {}

  placeOrder(orderId: string, amount: number): void {
    this.bus.emit(OrderPlacedEvent.type, { orderId, amount });
  }
}
