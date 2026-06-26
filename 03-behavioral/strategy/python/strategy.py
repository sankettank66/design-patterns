from abc import ABC, abstractmethod


class Strategy(ABC):
    @abstractmethod
    def execute(self, a: int, b: int) -> int:
        pass


class AddStrategy(Strategy):
    def execute(self, a: int, b: int) -> int:
        return a + b


class SubtractStrategy(Strategy):
    def execute(self, a: int, b: int) -> int:
        return a - b


class MultiplyStrategy(Strategy):
    def execute(self, a: int, b: int) -> int:
        return a * b


class Calculator:
    def __init__(self) -> None:
        self._strategy: Strategy | None = None

    def set_strategy(self, strategy: Strategy) -> None:
        self._strategy = strategy

    def calculate(self, a: int, b: int) -> int:
        if self._strategy is None:
            raise ValueError("Strategy not set")
        return self._strategy.execute(a, b)
