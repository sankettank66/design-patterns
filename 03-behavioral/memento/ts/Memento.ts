export class Memento {
  readonly timestamp: Date;

  constructor(private state: string) {
    this.timestamp = new Date();
  }

  getState(): string {
    return this.state;
  }
}

export class Editor {
  private content: string = '';

  type(words: string): void {
    this.content += words;
  }

  getContent(): string {
    return this.content;
  }

  save(): Memento {
    return new Memento(this.content);
  }

  restore(memento: Memento): void {
    this.content = memento.getState();
  }
}

export class History {
  private snapshots: Memento[] = [];

  push(m: Memento): void {
    this.snapshots.push(m);
  }

  pop(): Memento | null {
    return this.snapshots.pop() ?? null;
  }
}
