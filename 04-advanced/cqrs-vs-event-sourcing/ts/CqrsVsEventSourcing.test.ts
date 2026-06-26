import { describe, it, expect } from '@jest/globals';
import { CqrsOnly, EventSourcingOnly, CqrsWithEventSourcing } from './CqrsVsEventSourcing';

describe('CqrsOnly', () => {
  it('should add and remove items', () => {
    const cart = new CqrsOnly();
    cart.addItem({ id: '1', name: 'Book', quantity: 1 });
    expect(cart.getCart()).toHaveLength(1);
    cart.removeItem('1');
    expect(cart.getCart()).toHaveLength(0);
  });
});

describe('EventSourcingOnly', () => {
  it('should rebuild state from events', () => {
    const cart = new EventSourcingOnly();
    cart.addItem({ id: '1', name: 'Book', quantity: 1 });
    cart.addItem({ id: '2', name: 'Pen', quantity: 3 });
    expect(cart.getCart()).toHaveLength(2);
    cart.removeItem('1');
    expect(cart.getCart()).toHaveLength(1);
    expect(cart.getCart()[0].name).toBe('Pen');
  });
});

describe('CqrsWithEventSourcing', () => {
  it('should maintain event log and projected read model', () => {
    const cart = new CqrsWithEventSourcing();
    cart.addItem({ id: '1', name: 'Book', quantity: 1 });
    expect(cart.getCart()).toHaveLength(1);
    cart.addItem({ id: '2', name: 'Pen', quantity: 3 });
    expect(cart.getCart()).toHaveLength(2);
    cart.removeItem('1');
    expect(cart.getCart()).toHaveLength(1);
    expect(cart.getCart()[0].name).toBe('Pen');
  });
});
