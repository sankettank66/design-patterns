import { ConnectionPool } from "./ObjectPool";

describe("ConnectionPool", () => {
  it("acquires a connection", () => {
    const pool = new ConnectionPool(3);
    const conn = pool.acquire();
    expect(conn).not.toBeNull();
    expect(conn!.inUse).toBe(true);
  });

  it("releases a connection back to the pool", () => {
    const pool = new ConnectionPool(3);
    const conn = pool.acquire()!;
    expect(pool.getAvailableCount()).toBe(0);
    pool.release(conn);
    expect(pool.getAvailableCount()).toBe(1);
  });

  it("reuses released connections", () => {
    const pool = new ConnectionPool(3);
    const conn1 = pool.acquire()!;
    pool.release(conn1);
    const conn2 = pool.acquire()!;
    expect(conn2.id).toBe(conn1.id);
  });

  it("respects pool size limit", () => {
    const pool = new ConnectionPool(2);
    pool.acquire();
    pool.acquire();
    const conn3 = pool.acquire();
    expect(conn3).toBeNull();
  });
});
