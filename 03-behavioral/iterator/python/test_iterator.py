import pytest
from iterator import WordCollection, WordIterator


def test_traverses_all_elements():
    collection = WordCollection()
    collection.add("hello")
    collection.add("world")
    collection.add("foo")

    result = [word for word in collection]
    assert result == ["hello", "world", "foo"]


def test_has_next_returns_false_when_exhausted():
    collection = WordCollection()
    collection.add("only")

    it = iter(collection)
    assert next(it) == "only"
    with pytest.raises(StopIteration):
        next(it)


def test_supports_multiple_independent_traversals():
    collection = WordCollection()
    collection.add("a")
    collection.add("b")
    collection.add("c")

    it1 = iter(collection)
    it2 = iter(collection)

    assert next(it1) == "a"
    assert next(it1) == "b"
    assert next(it2) == "a"
    assert next(it1) == "c"
    assert next(it2) == "b"
    assert next(it2) == "c"
