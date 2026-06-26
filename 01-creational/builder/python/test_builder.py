import pytest
from builder import Director, ConcreteHouseBuilder, LuxuryHouseBuilder


class TestSimpleHouse:
    def test_builds_simple_house_with_basic_parts(self) -> None:
        builder = ConcreteHouseBuilder()
        director = Director(builder)
        director.construct_simple_house()
        house = builder.get_result()

        assert house.walls == "Standard walls"
        assert house.doors == "Standard doors"
        assert house.windows == "Standard windows"
        assert house.roof == "Standard roof"
        assert house.garage == ""


class TestLuxuryHouse:
    def test_builds_luxury_house_with_premium_parts(self) -> None:
        builder = LuxuryHouseBuilder()
        director = Director(builder)
        director.construct_luxury_house()
        house = builder.get_result()

        assert house.walls == "Reinforced concrete walls"
        assert house.doors == "Solid oak doors"
        assert house.windows == "Triple-glazed windows"
        assert house.roof == "Slate roof"
        assert house.garage == "Heated garage"
