class Command {
  constructor(public readonly type: string) {}
}

class AddItemCommand extends Command {
  constructor(
    public readonly cartId: string,
    public readonly itemId: string,
    public readonly name: string,
    public readonly price: number,
    public readonly quantity: number
  ) {
    super("AddItem");
  }
}

class RemoveItemCommand extends Command {
  constructor(
    public readonly cartId: string,
    public readonly itemId: string
  ) {
    super("RemoveItem");
  }
}

interface CommandHandler<T extends Command> {
  handle(command: T): void;
}

class Query {
  constructor(public readonly type: string) {}
}

class GetCartQuery extends Query {
  constructor(public readonly cartId: string) {
    super("GetCart");
  }
}

class GetItemCountQuery extends Query {
  constructor(public readonly cartId: string) {
    super("GetItemCount");
  }
}

interface QueryHandler<T extends Query, TResult> {
  handle(query: T): TResult;
}

interface WriteCartItem {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
}

interface ReadCartItem {
  itemId: string;
  name: string;
  totalPrice: number;
  quantity: number;
}

interface ReadCart {
  cartId: string;
  items: ReadCartItem[];
  total: number;
  itemCount: number;
}

class WriteModel {
  private carts: Map<string, WriteCartItem[]> = new Map();

  getCart(cartId: string): WriteCartItem[] {
    if (!this.carts.has(cartId)) {
      this.carts.set(cartId, []);
    }
    return this.carts.get(cartId)!;
  }

  addItem(cartId: string, item: WriteCartItem): void {
    const items = this.getCart(cartId);
    const existing = items.find(i => i.itemId === item.itemId);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      items.push({ ...item });
    }
  }

  removeItem(cartId: string, itemId: string): void {
    const items = this.getCart(cartId);
    const index = items.findIndex(i => i.itemId === itemId);
    if (index !== -1) {
      items.splice(index, 1);
    }
  }
}

class ReadModel {
  private carts: Map<string, ReadCart> = new Map();

  getCart(cartId: string): ReadCart | undefined {
    return this.carts.get(cartId);
  }

  updateCart(cartId: string, items: WriteCartItem[]): void {
    const readItems: ReadCartItem[] = items.map(i => ({
      itemId: i.itemId,
      name: i.name,
      totalPrice: i.price * i.quantity,
      quantity: i.quantity
    }));
    const total = readItems.reduce((s, i) => s + i.totalPrice, 0);
    const itemCount = readItems.reduce((s, i) => s + i.quantity, 0);
    this.carts.set(cartId, { cartId, items: readItems, total, itemCount });
  }
}

class ShoppingCartCommandHandler implements CommandHandler<AddItemCommand | RemoveItemCommand> {
  constructor(
    private writeModel: WriteModel,
    private readModel: ReadModel
  ) {}

  handle(command: AddItemCommand | RemoveItemCommand): void {
    if (command instanceof AddItemCommand) {
      this.writeModel.addItem(command.cartId, {
        itemId: command.itemId,
        name: command.name,
        price: command.price,
        quantity: command.quantity
      });
    } else if (command instanceof RemoveItemCommand) {
      this.writeModel.removeItem(command.cartId, command.itemId);
    }
    this.readModel.updateCart(command.cartId, this.writeModel.getCart(command.cartId));
  }
}

class ShoppingCartQueryHandler implements QueryHandler<GetCartQuery, ReadCart | undefined>, QueryHandler<GetItemCountQuery, number> {
  constructor(private readModel: ReadModel) {}

  handle(query: GetCartQuery | GetItemCountQuery): any {
    if (query instanceof GetCartQuery) {
      return this.readModel.getCart(query.cartId);
    } else if (query instanceof GetItemCountQuery) {
      const cart = this.readModel.getCart(query.cartId);
      return cart ? cart.itemCount : 0;
    }
  }
}

export {
  Command, AddItemCommand, RemoveItemCommand, CommandHandler,
  Query, GetCartQuery, GetItemCountQuery, QueryHandler,
  WriteModel, ReadModel, ShoppingCartCommandHandler, ShoppingCartQueryHandler
};
export type { WriteCartItem, ReadCartItem, ReadCart };
