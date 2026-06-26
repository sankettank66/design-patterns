from __future__ import annotations
from abc import ABC, abstractmethod
from typing import Optional


class Handler(ABC):
    @abstractmethod
    def set_next(self, handler: Handler) -> Handler:
        pass

    @abstractmethod
    def handle(self, request: str) -> Optional[str]:
        pass


class AbstractHandler(Handler):
    _next: Optional[Handler] = None

    def set_next(self, handler: Handler) -> Handler:
        self._next = handler
        return handler

    def handle(self, request: str) -> Optional[str]:
        if self._next:
            return self._next.handle(request)
        return None


class InfoHandler(AbstractHandler):
    def handle(self, request: str) -> Optional[str]:
        if request == 'INFO':
            return f'InfoHandler: Handling {request} request'
        return super().handle(request)


class WarningHandler(AbstractHandler):
    def handle(self, request: str) -> Optional[str]:
        if request == 'WARNING':
            return f'WarningHandler: Handling {request} request'
        return super().handle(request)


class ErrorHandler(AbstractHandler):
    def handle(self, request: str) -> Optional[str]:
        if request == 'ERROR':
            return f'ErrorHandler: Handling {request} request'
        return super().handle(request)
