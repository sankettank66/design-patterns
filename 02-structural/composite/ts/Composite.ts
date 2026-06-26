interface Component {
  getName(): string;
  getSize(): number;
}

class File implements Component {
  constructor(private name: string, private size: number) {}

  getName(): string {
    return this.name;
  }

  getSize(): number {
    return this.size;
  }
}

class Directory implements Component {
  private children: Component[] = [];

  constructor(private name: string) {}

  getName(): string {
    return this.name;
  }

  add(component: Component): void {
    this.children.push(component);
  }

  remove(component: Component): void {
    const idx = this.children.indexOf(component);
    if (idx !== -1) {
      this.children.splice(idx, 1);
    }
  }

  getSize(): number {
    return this.children.reduce((sum, child) => sum + child.getSize(), 0);
  }
}

export { Component, File, Directory };
