interface Strategy {
  execute(a: number, b: number): number
}

class AddStrategy implements Strategy {
  execute(a: number, b: number): number {
    return a + b
  }
}

class SubtractStrategy implements Strategy {
  execute(a: number, b: number): number {
    return a - b
  }
}

class MultiplyStrategy implements Strategy {
  execute(a: number, b: number): number {
    return a * b
  }
}

class Calculator {
  private strategy: Strategy

  setStrategy(strategy: Strategy): void {
    this.strategy = strategy
  }

  calculate(a: number, b: number): number {
    return this.strategy.execute(a, b)
  }
}

export { Strategy, AddStrategy, SubtractStrategy, MultiplyStrategy, Calculator }
