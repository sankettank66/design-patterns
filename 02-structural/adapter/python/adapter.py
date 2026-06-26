from abc import ABC, abstractmethod


class Target(ABC):
    @abstractmethod
    def request(self) -> str:
        pass


class Adaptee:
    def specific_request(self) -> str:
        return "Specific request: €12.99"


class Adapter(Target):
    def __init__(self, adaptee: Adaptee) -> None:
        self._adaptee = adaptee

    def request(self) -> str:
        result = self._adaptee.specific_request()
        return f"Adapted: {result} -> $14.99"
