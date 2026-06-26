from yagni_principle import User, OverEngineeredUser, Role


def test_simple_user_creation():
    user = User(id="1", name="Alice", email="alice@example.com")
    assert user.id == "1"
    assert user.name == "Alice"
    assert user.email == "alice@example.com"


def test_simple_user_update_name():
    user = User(id="2", name="Bob", email="bob@example.com")
    user.name = "Robert"
    assert user.name == "Robert"


def test_over_engineered_defaults():
    user = OverEngineeredUser("3", "Charlie", "charlie@example.com", "hashed_pass")
    assert user.role == Role.VIEWER
    assert user.has_permission("read") is True
    assert user.has_permission("write") is False


def test_over_engineered_role_change():
    user = OverEngineeredUser("4", "Diana", "diana@example.com", "hashed_pass")
    user.change_role(Role.ADMIN)
    assert len(user.audit_log) == 1
    assert user.audit_log[0].action == "role changed to admin"
