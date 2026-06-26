import pytest

from kiss_principle import over_engineered_fizz_buzz, simple_fizz_buzz


expected = [
    "1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz",
    "11", "Fizz", "13", "14", "FizzBuzz",
]


class TestKissPrinciple:
    def test_over_engineered_version(self) -> None:
        assert over_engineered_fizz_buzz(15) == expected

    def test_simple_version(self) -> None:
        assert simple_fizz_buzz(15) == expected
