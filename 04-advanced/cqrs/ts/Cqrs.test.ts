import {
  AddItemCommand, RemoveItemCommand,
  GetCartQuery, GetItemCountQuery,
  WriteModel, ReadModel,
  ShoppingCartCommandHandler, ShoppingCartQueryHandler
} from "./Cqrs";

describe("CQRS - Shopping Cart", () => {
  let writeModel: WriteModel;
  let readModel: ReadModel;
  let commandHandler: ShoppingCartCommandHandler;
  let queryHandler: ShoppingCartQueryHandler;

  beforeEach(() => {
    writeModel = new WriteModel();
    readModel = new ReadModel();
    commandHandler = new ShoppingCartCommandHandler(writeModel, readModel);
    queryHandler = new ShoppingCartQueryHandler(readModel);
  });

  it("should add items via command and read via query", () => {
    commandHandler.handle(new AddItemCommand("cart1", "item1", "Apple", 1.5, 2));
    commandHandler.handle(new AddItemCommand("cart1", "item2", "Banana", 0.5, 3));

    const cart = queryHandler.handle(new GetCartQuery("cart1"));
    expect(cart).toBeDefined();
    expect(cart!.items).toHaveLength(2);
    expect(cart!.total).toBeCloseTo(4.5);
    expect(cart!.itemCount).toBe(5);
  });

  it("should remove items via command and read via query", () => {
    commandHandler.handle(new AddItemCommand("cart1", "item1", "Apple", 1.5, 2));
    commandHandler.handle(new AddItemCommand("cart1", "item2", "Banana", 0.5, 3));
    commandHandler.handle(new RemoveItemCommand("cart1", "item1"));

    const cart = queryHandler.handle(new GetCartQuery("cart1"));
    expect(cart!.items).toHaveLength(1);
    expect(cart!.total).toBeCloseTo(1.5);
    expect(cart!.itemCount).toBe(3);
  });

  it("should return item count via GetItemCountQuery", () => {
    commandHandler.handle(new AddItemCommand("cart1", "item1", "Apple", 1.5, 2));

    const count = queryHandler.handle(new GetItemCountQuery("cart1"));
    expect(count).toBe(2);
  });

  it("should return 0 for non-existent cart item count", () => {
    const count = queryHandler.handle(new GetItemCountQuery("nonexistent"));
    expect(count).toBe(0);
  });

  it("should keep read and write models consistent after multiple commands", () => {
    commandHandler.handle(new AddItemCommand("cart1", "item1", "Apple", 1.5, 2));
    commandHandler.handle(new AddItemCommand("cart1", "item1", "Apple", 1.5, 3));

    const cart = queryHandler.handle(new GetCartQuery("cart1"));
    expect(cart!.items).toHaveLength(1);
    expect(cart!.itemCount).toBe(5);
    expect(cart!.total).toBeCloseTo(7.5);
  });
});
