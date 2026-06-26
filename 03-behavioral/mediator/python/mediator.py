from abc import ABC, abstractmethod


class Mediator(ABC):
    @abstractmethod
    def send_message(self, message: str, sender: 'User') -> None:
        pass


class ChatRoom(Mediator):
    def __init__(self) -> None:
        self._users: list['User'] = []

    def add_user(self, user: 'User') -> None:
        self._users.append(user)

    def send_message(self, message: str, sender: 'User') -> None:
        for user in self._users:
            if user != sender:
                user.receive(message, sender.get_name())


class User:
    def __init__(self, name: str, mediator: Mediator) -> None:
        self._name = name
        self._mediator = mediator

    def get_name(self) -> str:
        return self._name

    def send(self, message: str) -> None:
        self._mediator.send_message(message, self)

    def receive(self, message: str, sender_name: str) -> None:
        print(f"{self._name} received from {sender_name}: {message}")
