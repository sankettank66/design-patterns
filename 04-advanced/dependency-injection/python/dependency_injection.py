from abc import ABC, abstractmethod
from typing import Callable


class EmailSender(ABC):
    @abstractmethod
    def send(self, to: str, subject: str, body: str) -> str:
        pass


class SmtpEmailSender(EmailSender):
    def send(self, to: str, subject: str, body: str) -> str:
        return f"[SMTP] Email sent to {to}: {subject}"


class SendGridEmailSender(EmailSender):
    def send(self, to: str, subject: str, body: str) -> str:
        return f"[SendGrid] Email sent to {to}: {subject}"


class NotificationService:
    def __init__(self, email_sender: EmailSender) -> None:
        self._email_sender = email_sender

    def send_notification(self, to: str, message: str) -> str:
        return self._email_sender.send(to, "Notification", message)


class DIContainer:
    def __init__(self) -> None:
        self._registry: dict[str, Callable] = {}

    def register(self, key: str, factory: Callable) -> None:
        self._registry[key] = factory

    def resolve(self, key: str):
        factory = self._registry.get(key)
        if factory is None:
            raise KeyError(f"No factory registered for {key}")
        return factory()
