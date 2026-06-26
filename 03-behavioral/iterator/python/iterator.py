from typing import List


class WordCollection:
    def __init__(self) -> None:
        self._items: List[str] = []

    def add(self, word: str) -> None:
        self._items.append(word)

    def __iter__(self):
        return WordIterator(self)

    def __getitem__(self, index: int) -> str:
        return self._items[index]

    def __len__(self) -> int:
        return len(self._items)


class WordIterator:
    def __init__(self, collection: WordCollection) -> None:
        self._collection = collection
        self._index = 0

    def __iter__(self):
        return self

    def __next__(self) -> str:
        if self._index < len(self._collection):
            result = self._collection[self._index]
            self._index += 1
            return result
        raise StopIteration
