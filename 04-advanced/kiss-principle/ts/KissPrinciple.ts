// --- Over-engineered version (KISS violation) ---

interface FizzRule {
  matches(n: number): boolean;
  output: string;
}

class DivisibleBy3Rule implements FizzRule {
  output = "Fizz";
  matches(n: number): boolean {
    return n % 3 === 0;
  }
}

class DivisibleBy5Rule implements FizzRule {
  output = "Buzz";
  matches(n: number): boolean {
    return n % 5 === 0;
  }
}

class DivisibleBy15Rule implements FizzRule {
  output = "FizzBuzz";
  matches(n: number): boolean {
    return n % 15 === 0;
  }
}

class DefaultRule implements FizzRule {
  output = "";
  matches(_n: number): boolean {
    return true;
  }
}

class RuleEngine {
  constructor(private rules: FizzRule[]) {}

  evaluate(n: number): string {
    for (const rule of this.rules) {
      if (rule.matches(n)) {
        return rule.output;
      }
    }
    return n.toString();
  }
}

class FizzBuzzFactory {
  static createEngine(): RuleEngine {
    return new RuleEngine([
      new DivisibleBy15Rule(),
      new DivisibleBy3Rule(),
      new DivisibleBy5Rule(),
      new DefaultRule(),
    ]);
  }
}

export function overEngineeredFizzBuzz(limit: number): string[] {
  const engine = FizzBuzzFactory.createEngine();
  const result: string[] = [];
  for (let i = 1; i <= limit; i++) {
    const output = engine.evaluate(i);
    result.push(output || i.toString());
  }
  return result;
}

// --- Simple version (KISS applied) ---

export function simpleFizzBuzz(limit: number): string[] {
  const result: string[] = [];
  for (let i = 1; i <= limit; i++) {
    if (i % 15 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(i.toString());
    }
  }
  return result;
}
