from abc import ABC, abstractmethod


class House:
    def __init__(self) -> None:
        self.walls: str = ""
        self.doors: str = ""
        self.windows: str = ""
        self.roof: str = ""
        self.garage: str = ""


class HouseBuilder(ABC):
    @abstractmethod
    def build_walls(self) -> None: ...

    @abstractmethod
    def build_doors(self) -> None: ...

    @abstractmethod
    def build_windows(self) -> None: ...

    @abstractmethod
    def build_roof(self) -> None: ...

    @abstractmethod
    def build_garage(self) -> None: ...

    @abstractmethod
    def get_result(self) -> House: ...


class ConcreteHouseBuilder(HouseBuilder):
    def __init__(self) -> None:
        self.house = House()

    def build_walls(self) -> None:
        self.house.walls = "Standard walls"

    def build_doors(self) -> None:
        self.house.doors = "Standard doors"

    def build_windows(self) -> None:
        self.house.windows = "Standard windows"

    def build_roof(self) -> None:
        self.house.roof = "Standard roof"

    def build_garage(self) -> None:
        self.house.garage = "Standard garage"

    def get_result(self) -> House:
        return self.house


class LuxuryHouseBuilder(HouseBuilder):
    def __init__(self) -> None:
        self.house = House()

    def build_walls(self) -> None:
        self.house.walls = "Reinforced concrete walls"

    def build_doors(self) -> None:
        self.house.doors = "Solid oak doors"

    def build_windows(self) -> None:
        self.house.windows = "Triple-glazed windows"

    def build_roof(self) -> None:
        self.house.roof = "Slate roof"

    def build_garage(self) -> None:
        self.house.garage = "Heated garage"

    def get_result(self) -> House:
        return self.house


class Director:
    def __init__(self, builder: HouseBuilder) -> None:
        self._builder = builder

    @property
    def builder(self) -> HouseBuilder:
        return self._builder

    @builder.setter
    def builder(self, builder: HouseBuilder) -> None:
        self._builder = builder

    def construct_simple_house(self) -> None:
        self._builder.build_walls()
        self._builder.build_doors()
        self._builder.build_windows()
        self._builder.build_roof()

    def construct_luxury_house(self) -> None:
        self._builder.build_walls()
        self._builder.build_doors()
        self._builder.build_windows()
        self._builder.build_roof()
        self._builder.build_garage()
