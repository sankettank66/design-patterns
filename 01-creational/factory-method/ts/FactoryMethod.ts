interface Product {
  operation(): string;
}

class ConcreteProductA implements Product {
  operation(): string {
    return "Result from ConcreteProductA";
  }
}

class ConcreteProductB implements Product {
  operation(): string {
    return "Result from ConcreteProductB";
  }
}

abstract class Creator {
  abstract factoryMethod(): Product;

  someOperation(): string {
    const product = this.factoryMethod();
    return `Creator: ${product.operation()}`;
  }
}

class ConcreteCreatorA extends Creator {
  factoryMethod(): Product {
    return new ConcreteProductA();
  }
}

class ConcreteCreatorB extends Creator {
  factoryMethod(): Product {
    return new ConcreteProductB();
  }
}

export { Product, ConcreteProductA, ConcreteProductB, Creator, ConcreteCreatorA, ConcreteCreatorB };
