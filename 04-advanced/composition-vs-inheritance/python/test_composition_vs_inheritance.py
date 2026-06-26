import pytest
from composition_vs_inheritance import (
    Eagle,
    Penguin,
    EagleComposed,
    PenguinComposed,
    SwimMovement,
)


class TestInheritance:
    def test_eagle_can_fly(self):
        eagle = Eagle("Eagle")
        assert eagle.fly() == "Eagle is flying"

    def test_penguin_incorrectly_inherits_fly(self):
        penguin = Penguin("Penguin")
        assert penguin.fly() == "Penguin is flying"


class TestComposition:
    def test_eagle_composed_can_fly(self):
        eagle = EagleComposed("Eagle")
        assert eagle.move() == "Eagle is flying"

    def test_penguin_composed_swims(self):
        penguin = PenguinComposed("Penguin")
        assert penguin.move() == "Penguin is swimming"

    def test_penguin_can_change_behavior(self):
        penguin = PenguinComposed("Penguin")
        penguin.set_movement(SwimMovement())
        assert penguin.move() == "Penguin is swimming"
