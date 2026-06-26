import { EventBus, EmailNotificationHandler, InventoryUpdateHandler, OrderPlacedEvent } from './EventDrivenArchitecture';

describe('EventDrivenArchitecture', () => {
  let bus: EventBus;

  beforeEach(() => {
    bus = new EventBus();
  });

  it('should invoke handlers when event is emitted', () => {
    const emailHandler = new EmailNotificationHandler();
    const inventoryHandler = new InventoryUpdateHandler();
    const emailSpy = jest.spyOn(emailHandler, 'onOrderPlaced');
    const inventorySpy = jest.spyOn(inventoryHandler, 'onOrderPlaced');

    bus.on(OrderPlacedEvent.type, emailHandler.onOrderPlaced.bind(emailHandler));
    bus.on(OrderPlacedEvent.type, inventoryHandler.onOrderPlaced.bind(inventoryHandler));

    bus.emit(OrderPlacedEvent.type, { orderId: '123', amount: 99.99 });

    expect(emailSpy).toHaveBeenCalledTimes(1);
    expect(inventorySpy).toHaveBeenCalledTimes(1);
  });

  it('should not invoke handlers for unrelated events', () => {
    const handler = jest.fn();

    bus.on('order.shipped', handler);
    bus.emit(OrderPlacedEvent.type, { orderId: '123', amount: 99.99 });

    expect(handler).not.toHaveBeenCalled();
  });

  it('should allow removing a handler', () => {
    const handler = jest.fn();

    bus.on(OrderPlacedEvent.type, handler);
    bus.off(OrderPlacedEvent.type, handler);
    bus.emit(OrderPlacedEvent.type, { orderId: '123', amount: 99.99 });

    expect(handler).not.toHaveBeenCalled();
  });
});
