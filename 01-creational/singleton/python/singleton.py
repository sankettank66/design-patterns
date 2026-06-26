from typing import Optional


class Singleton:
    _instance: Optional["Singleton"] = None

    def __new__(cls) -> "Singleton":
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

    def some_business_logic(self) -> str:
        return "Executing business logic on the singleton instance"
