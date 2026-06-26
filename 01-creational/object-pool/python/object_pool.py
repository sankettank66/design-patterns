from typing import List, Optional


class Connection:
    _next_id = 1

    def __init__(self) -> None:
        self.id = Connection._next_id
        Connection._next_id += 1
        self.in_use = False

    def query(self, sql: str) -> str:
        return f"Connection {self.id} executing: {sql}"


class ConnectionPool:
    def __init__(self, max_size: int = 5) -> None:
        self._available: List[Connection] = []
        self._in_use: List[Connection] = []
        self._max_size = max_size

    def acquire(self) -> Optional[Connection]:
        if self._available:
            conn = self._available.pop()
            conn.in_use = True
            self._in_use.append(conn)
            return conn

        if len(self._in_use) < self._max_size:
            conn = Connection()
            conn.in_use = True
            self._in_use.append(conn)
            return conn

        return None

    def release(self, conn: Connection) -> None:
        if conn in self._in_use:
            self._in_use.remove(conn)
            conn.in_use = False
            self._available.append(conn)

    def get_available_count(self) -> int:
        return len(self._available)
