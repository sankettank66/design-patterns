import pytest
from repository import InMemoryUserRepository, UserService, User


@pytest.fixture
def repo():
    return InMemoryUserRepository()


@pytest.fixture
def service(repo):
    return UserService(repo)


def test_save_and_find_by_id(service):
    service.create_user("1", "Alice", "alice@example.com")
    user = service.get_user("1")
    assert user == User(id="1", name="Alice", email="alice@example.com")


def test_find_all_returns_all_users(service):
    service.create_user("1", "Alice", "alice@example.com")
    service.create_user("2", "Bob", "bob@example.com")
    users = service.get_all_users()
    assert len(users) == 2


def test_delete_removes_user(service):
    service.create_user("1", "Alice", "alice@example.com")
    service.remove_user("1")
    assert service.get_user("1") is None
