from abc import ABC, abstractmethod


class Command(ABC):
    @abstractmethod
    def execute(self) -> None:
        pass

    @abstractmethod
    def undo(self) -> None:
        pass


class TextEditor:
    def __init__(self) -> None:
        self._content: str = ""
        self._history: list[str] = []

    def get_content(self) -> str:
        return self._content

    def bold(self) -> None:
        self._history.append(self._content)
        self._content = f"**{self._content}**"

    def italic(self) -> None:
        self._history.append(self._content)
        self._content = f"*{self._content}*"

    def restore(self) -> None:
        if self._history:
            self._content = self._history.pop()


class BoldCommand(Command):
    def __init__(self, editor: TextEditor) -> None:
        self._editor = editor

    def execute(self) -> None:
        self._editor.bold()

    def undo(self) -> None:
        self._editor.restore()


class ItalicCommand(Command):
    def __init__(self, editor: TextEditor) -> None:
        self._editor = editor

    def execute(self) -> None:
        self._editor.italic()

    def undo(self) -> None:
        self._editor.restore()


class Button:
    def __init__(self) -> None:
        self._command: Command | None = None

    def set_command(self, command: Command) -> None:
        self._command = command

    def press(self) -> None:
        if self._command:
            self._command.execute()


class CommandHistory:
    def __init__(self) -> None:
        self._history: list[Command] = []

    def push(self, command: Command) -> None:
        self._history.append(command)

    def pop(self) -> Command | None:
        return self._history.pop() if self._history else None

    def is_empty(self) -> bool:
        return len(self._history) == 0
