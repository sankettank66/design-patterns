export class Connection {
  private static nextId = 1;
  public readonly id: number;
  public inUse = false;

  constructor() {
    this.id = Connection.nextId++;
  }

  query(sql: string): string {
    return `Connection ${this.id} executing: ${sql}`;
  }
}

export class ConnectionPool {
  private readonly available: Connection[] = [];
  private readonly inUse: Connection[] = [];
  private readonly maxSize: number;

  constructor(maxSize: number = 5) {
    this.maxSize = maxSize;
  }

  acquire(): Connection | null {
    if (this.available.length > 0) {
      const conn = this.available.pop()!;
      conn.inUse = true;
      this.inUse.push(conn);
      return conn;
    }

    if (this.inUse.length < this.maxSize) {
      const conn = new Connection();
      conn.inUse = true;
      this.inUse.push(conn);
      return conn;
    }

    return null;
  }

  release(conn: Connection): void {
    const index = this.inUse.indexOf(conn);
    if (index !== -1) {
      this.inUse.splice(index, 1);
      conn.inUse = false;
      this.available.push(conn);
    }
  }

  getAvailableCount(): number {
    return this.available.length;
  }
}
