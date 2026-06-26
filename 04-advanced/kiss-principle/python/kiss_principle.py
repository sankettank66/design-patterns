from abc import ABC, abstractmethod


# --- Over-engineered version (KISS violation) ---

class FizzRule(ABC):
    @abstractmethod
    def matches(self, n: int) -> bool:
        pass

    @property
    @abstractmethod
    def output(self) -> str:
        pass


class DivisibleBy3Rule(FizzRule):
    @property
    def output(self) -> str:
        return "Fizz"

    def matches(self, n: int) -> bool:
        return n % 3 == 0


class DivisibleBy5Rule(FizzRule):
    @property
    def output(self) -> str:
        return "Buzz"

    def matches(self, n: int) -> bool:
        return n % 5 == 0


class DivisibleBy15Rule(FizzRule):
    @property
    def output(self) -> str:
        return "FizzBuzz"

    def matches(self, n: int) -> bool:
        return n % 15 == 0


class DefaultRule(FizzRule):
    @property
    def output(self) -> str:
        return ""

    def matches(self, n: int) -> bool:
        return True


class RuleEngine:
    def __init__(self, rules: list[FizzRule]) -> None:
        self._rules = rules

    def evaluate(self, n: int) -> str:
        for rule in self._rules:
            if rule.matches(n):
                return rule.output
        return str(n)


class FizzBuzzFactory:
    @staticmethod
    def create_engine() -> RuleEngine:
        return RuleEngine([
            DivisibleBy15Rule(),
            DivisibleBy3Rule(),
            DivisibleBy5Rule(),
            DefaultRule(),
        ])


def over_engineered_fizz_buzz(limit: int) -> list[str]:
    engine = FizzBuzzFactory.create_engine()
    return [engine.evaluate(i) or str(i) for i in range(1, limit + 1)]


# --- Simple version (KISS applied) ---

def simple_fizz_buzz(limit: int) -> list[str]:
    result: list[str] = []
    for i in range(1, limit + 1):
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))
    return result
