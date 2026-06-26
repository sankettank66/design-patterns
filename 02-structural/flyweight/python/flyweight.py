class Character:
    def __init__(self, char: str, font: str, size: int) -> None:
        self._char = char
        self._font = font
        self._size = size

    def render(self, x: int, y: int) -> str:
        return f"Char '{self._char}' at ({x},{y}) [font={self._font}, size={self._size}]"

    @property
    def char(self) -> str:
        return self._char

    @property
    def font(self) -> str:
        return self._font

    @property
    def size(self) -> int:
        return self._size


class CharacterFactory:
    def __init__(self) -> None:
        self._pool: dict[str, Character] = {}

    def get_character(self, char: str, font: str, size: int) -> Character:
        key = f"{char}_{font}_{size}"
        if key not in self._pool:
            self._pool[key] = Character(char, font, size)
        return self._pool[key]

    @property
    def pool_size(self) -> int:
        return len(self._pool)


class TextRenderer:
    def __init__(self) -> None:
        self._factory = CharacterFactory()

    def render(self, text: str, font: str, size: int) -> list[str]:
        lines: list[str] = []
        x = 0
        y = 0
        for ch in text:
            if ch == '\n':
                x = 0
                y += 1
                continue
            c = self._factory.get_character(ch, font, size)
            lines.append(c.render(x, y))
            x += 1
        return lines

    @property
    def factory(self) -> CharacterFactory:
        return self._factory
