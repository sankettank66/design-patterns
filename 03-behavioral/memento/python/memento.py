from __future__ import annotations
from datetime import datetime
from typing import Optional


class Memento:
    def __init__(self, state: str) -> None:
        self._state: str = state
        self.timestamp: datetime = datetime.now()

    def get_state(self) -> str:
        return self._state


class Editor:
    def __init__(self) -> None:
        self._content: str = ''

    def type(self, words: str) -> None:
        self._content += words

    def get_content(self) -> str:
        return self._content

    def save(self) -> Memento:
        return Memento(self._content)

    def restore(self, memento: Memento) -> None:
        self._content = memento.get_state()


class History:
    def __init__(self) -> None:
        self._snapshots: list[Memento] = []

    def push(self, m: Memento) -> None:
        self._snapshots.append(m)

    def pop(self) -> Optional[Memento]:
        return self._snapshots.pop() if self._snapshots else None
