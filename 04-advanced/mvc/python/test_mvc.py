import pytest
from mvc import TodoModel, TodoView, TodoController


@pytest.fixture
def controller():
    model = TodoModel()
    view = TodoView()
    return TodoController(model, view)


def test_add_todo_creates_todo_and_returns_rendered_string(controller):
    output = controller.add_todo("Test task")
    assert "Test task" in output
    assert "[ ]" in output


def test_toggle_todo_changes_completion_status(controller):
    controller.add_todo("Toggle me")
    toggled = controller.toggle_todo(1)
    assert "[x]" in toggled
    toggled_again = controller.toggle_todo(1)
    assert "[ ]" in toggled_again


def test_view_renders_todos_correctly(controller):
    controller.add_todo("First")
    controller.add_todo("Second")
    controller.toggle_todo(1)
    output = controller.get_todos()
    assert "[x] 1: First" in output
    assert "[ ] 2: Second" in output


def test_delete_todo_removes_todo(controller):
    controller.add_todo("To delete")
    assert controller.delete_todo(1) is True
    assert controller.delete_todo(99) is False
    output = controller.get_todos()
    assert output == "No todos."


def test_view_renders_empty_state():
    view = TodoView()
    assert view.render_todos([]) == "No todos."
