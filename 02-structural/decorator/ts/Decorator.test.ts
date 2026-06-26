import { ConcreteComponent, ConcreteDecoratorA, ConcreteDecoratorB } from "./Decorator";

describe("Decorator", () => {
  it("ConcreteComponent works standalone", () => {
    const component = new ConcreteComponent();
    expect(component.operation()).toBe("ConcreteComponent");
  });

  it("DecoratorA wraps and extends behavior", () => {
    const component = new ConcreteComponent();
    const decoratorA = new ConcreteDecoratorA(component);
    expect(decoratorA.operation()).toBe("ConcreteDecoratorA(ConcreteComponent)");
  });

  it("DecoratorB wraps and extends behavior", () => {
    const component = new ConcreteComponent();
    const decoratorB = new ConcreteDecoratorB(component);
    expect(decoratorB.operation()).toBe("ConcreteDecoratorB(ConcreteComponent)");
  });

  it("multiple decorators stack correctly", () => {
    const component = new ConcreteComponent();
    const decoratorA = new ConcreteDecoratorA(component);
    const decoratorB = new ConcreteDecoratorB(decoratorA);
    expect(decoratorB.operation()).toBe("ConcreteDecoratorB(ConcreteDecoratorA(ConcreteComponent))");
  });
});
