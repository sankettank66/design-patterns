import pytest
from memento import Editor, History


def test_saving_state_creates_a_snapshot():
    editor = Editor()
    history = History()

    editor.type("Hello, ")
    history.push(editor.save())

    editor.type("world!")
    history.push(editor.save())

    assert history.pop().get_state() == "Hello, world!"
    assert history.pop().get_state() == "Hello, "


def test_restoring_state_rolls_back_content():
    editor = Editor()
    history = History()

    editor.type("First draft")
    history.push(editor.save())

    editor.type(" - revised")
    editor.restore(history.pop())

    assert editor.get_content() == "First draft"


def test_multiple_undo_operations():
    editor = Editor()
    history = History()

    editor.type("a")
    history.push(editor.save())

    editor.type("b")
    history.push(editor.save())

    editor.type("c")

    assert editor.get_content() == "abc"

    editor.restore(history.pop())
    assert editor.get_content() == "ab"

    editor.restore(history.pop())
    assert editor.get_content() == "a"
