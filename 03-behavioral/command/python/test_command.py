import pytest
from command import TextEditor, BoldCommand, ItalicCommand, Button, CommandHistory


@pytest.fixture
def editor() -> TextEditor:
    ed = TextEditor()
    ed._content = "Hello"
    return ed


class TestBoldCommand:
    def test_execute_formats_text_bold(self, editor: TextEditor) -> None:
        cmd = BoldCommand(editor)
        cmd.execute()
        assert editor.get_content() == "**Hello**"

    def test_undo_restores_previous_content(self, editor: TextEditor) -> None:
        cmd = BoldCommand(editor)
        cmd.execute()
        assert editor.get_content() == "**Hello**"
        cmd.undo()
        assert editor.get_content() == "Hello"


class TestItalicCommand:
    def test_execute_formats_text_italic(self, editor: TextEditor) -> None:
        cmd = ItalicCommand(editor)
        cmd.execute()
        assert editor.get_content() == "*Hello*"

    def test_undo_restores_previous_content(self, editor: TextEditor) -> None:
        cmd = ItalicCommand(editor)
        cmd.execute()
        assert editor.get_content() == "*Hello*"
        cmd.undo()
        assert editor.get_content() == "Hello"


class TestButton:
    def test_press_executes_command(self, editor: TextEditor) -> None:
        button = Button()
        cmd = BoldCommand(editor)
        button.set_command(cmd)
        button.press()
        assert editor.get_content() == "**Hello**"


class TestCommandHistory:
    def test_undo_stack(self, editor: TextEditor) -> None:
        history = CommandHistory()
        bold_cmd = BoldCommand(editor)
        italic_cmd = ItalicCommand(editor)

        bold_cmd.execute()
        history.push(bold_cmd)

        italic_cmd.execute()
        history.push(italic_cmd)

        assert editor.get_content() == "***Hello***"

        last_cmd = history.pop()
        assert last_cmd is not None
        last_cmd.undo()
        assert editor.get_content() == "**Hello**"

        first_cmd = history.pop()
        assert first_cmd is not None
        first_cmd.undo()
        assert editor.get_content() == "Hello"
