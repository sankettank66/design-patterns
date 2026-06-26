import pytest
from object_pool import ConnectionPool


def test_acquire_returns_connection():
    pool = ConnectionPool(3)
    conn = pool.acquire()
    assert conn is not None
    assert conn.in_use is True


def test_release_returns_to_pool():
    pool = ConnectionPool(3)
    conn = pool.acquire()
    assert conn is not None
    assert pool.get_available_count() == 0
    pool.release(conn)
    assert pool.get_available_count() == 1


def test_pool_reuses_released_connections():
    pool = ConnectionPool(3)
    conn1 = pool.acquire()
    assert conn1 is not None
    pool.release(conn1)
    conn2 = pool.acquire()
    assert conn2 is not None
    assert conn2.id == conn1.id


def test_pool_respects_limit():
    pool = ConnectionPool(2)
    pool.acquire()
    pool.acquire()
    conn3 = pool.acquire()
    assert conn3 is None
