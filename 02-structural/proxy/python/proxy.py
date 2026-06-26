from abc import ABC, abstractmethod


class Subject(ABC):
    @abstractmethod
    def request(self) -> str:
        pass


class RealSubject(Subject):
    def __init__(self) -> None:
        print("RealSubject: __init__ - expensive creation")

    def request(self) -> str:
        return "RealSubject: handling request"


class Proxy(Subject):
    def __init__(self, access_allowed: bool = True) -> None:
        self._real_subject: RealSubject | None = None
        self._access_allowed = access_allowed

    def request(self) -> str:
        if not self._access_allowed:
            return "Proxy: access denied"

        if self._real_subject is None:
            self._real_subject = RealSubject()

        return f"Proxy: delegating to RealSubject\n{self._real_subject.request()}"
