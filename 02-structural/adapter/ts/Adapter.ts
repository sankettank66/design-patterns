export interface Target {
  request(): string;
}

export class Adaptee {
  public specificRequest(): string {
    return "Specific request: €12.99";
  }
}

export class Adapter implements Target {
  private adaptee: Adaptee;

  constructor(adaptee: Adaptee) {
    this.adaptee = adaptee;
  }

  public request(): string {
    const result = this.adaptee.specificRequest();
    return `Adapted: ${result} -> $14.99`;
  }
}
