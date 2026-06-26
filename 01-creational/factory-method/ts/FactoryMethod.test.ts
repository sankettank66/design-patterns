import { ConcreteCreatorA, ConcreteCreatorB, ConcreteProductA, ConcreteProductB } from "./FactoryMethod";

describe("FactoryMethod", () => {
  test("ConcreteCreatorA returns ConcreteProductA", () => {
    const creator = new ConcreteCreatorA();
    const product = creator.factoryMethod();
    expect(product).toBeInstanceOf(ConcreteProductA);
  });

  test("ConcreteCreatorB returns ConcreteProductB", () => {
    const creator = new ConcreteCreatorB();
    const product = creator.factoryMethod();
    expect(product).toBeInstanceOf(ConcreteProductB);
  });

  test("ConcreteCreatorA someOperation works", () => {
    const creator = new ConcreteCreatorA();
    expect(creator.someOperation()).toBe("Creator: Result from ConcreteProductA");
  });

  test("ConcreteCreatorB someOperation works", () => {
    const creator = new ConcreteCreatorB();
    expect(creator.someOperation()).toBe("Creator: Result from ConcreteProductB");
  });
});
