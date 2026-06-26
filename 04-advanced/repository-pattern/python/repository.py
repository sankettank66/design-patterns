from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Optional, List


@dataclass
class User:
    id: str
    name: str
    email: str


class Repository(ABC):
    @abstractmethod
    def find_by_id(self, id: str) -> Optional[User]:
        ...

    @abstractmethod
    def find_all(self) -> List[User]:
        ...

    @abstractmethod
    def save(self, entity: User) -> None:
        ...

    @abstractmethod
    def delete(self, id: str) -> None:
        ...


class InMemoryUserRepository(Repository):
    def __init__(self) -> None:
        self._users: dict[str, User] = {}

    def find_by_id(self, id: str) -> Optional[User]:
        return self._users.get(id)

    def find_all(self) -> List[User]:
        return list(self._users.values())

    def save(self, entity: User) -> None:
        self._users[entity.id] = entity

    def delete(self, id: str) -> None:
        self._users.pop(id, None)


class UserService:
    def __init__(self, repository: Repository) -> None:
        self._repository = repository

    def get_user(self, id: str) -> Optional[User]:
        return self._repository.find_by_id(id)

    def get_all_users(self) -> List[User]:
        return self._repository.find_all()

    def create_user(self, id: str, name: str, email: str) -> None:
        self._repository.save(User(id=id, name=name, email=email))

    def remove_user(self, id: str) -> None:
        self._repository.delete(id)
