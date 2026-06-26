from abc import ABC, abstractmethod


# ── Inheritance approach (is-a) ──
class Animal:
    def __init__(self, name: str):
        self.name = name

    def speak(self) -> str:
        return f"{self.name} makes a sound"


class Bird(Animal):
    def fly(self) -> str:
        return f"{self.name} is flying"


class Eagle(Bird):
    def speak(self) -> str:
        return f"{self.name} screeches"


class Penguin(Bird):
    def speak(self) -> str:
        return f"{self.name} honks"
    # Inherits fly() incorrectly - penguins can't fly


# ── Composition approach (has-a) ──
class MovementStrategy(ABC):
    @abstractmethod
    def move(self, name: str) -> str:
        pass


class FlyMovement(MovementStrategy):
    def move(self, name: str) -> str:
        return f"{name} is flying"


class SwimMovement(MovementStrategy):
    def move(self, name: str) -> str:
        return f"{name} is swimming"


class WalkMovement(MovementStrategy):
    def move(self, name: str) -> str:
        return f"{name} is walking"


class AnimalComposed:
    def __init__(self, name: str, movement: MovementStrategy):
        self.name = name
        self._movement = movement

    def move(self) -> str:
        return self._movement.move(self.name)

    def set_movement(self, movement: MovementStrategy) -> None:
        self._movement = movement

    def speak(self) -> str:
        return f"{self.name} makes a sound"


class EagleComposed(AnimalComposed):
    def __init__(self, name: str):
        super().__init__(name, FlyMovement())

    def speak(self) -> str:
        return f"{self.name} screeches"


class PenguinComposed(AnimalComposed):
    def __init__(self, name: str):
        super().__init__(name, SwimMovement())

    def speak(self) -> str:
        return f"{self.name} honks"
