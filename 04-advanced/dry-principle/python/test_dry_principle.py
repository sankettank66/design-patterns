import pytest
from dry_principle import (
    format_user_address,
    format_company_address,
    validate_address,
    validate_non_empty,
    HasAddress,
    User,
    Company,
)


class TestFormatAddress:
    def setup_method(self):
        self.user = User(
            name="Alice",
            street="123 Main St",
            city="Springfield",
            state="IL",
            zip="62701",
        )
        self.company = Company(
            name="Acme Corp",
            street="456 Oak Ave",
            city="Metropolis",
            state="NY",
            zip="10001",
        )

    def test_formats_user_address_with_state(self):
        assert format_user_address(self.user) == "123 Main St, Springfield, IL 62701"

    def test_formats_user_address_without_state(self):
        no_state = User(
            name="Alice",
            street="123 Main St",
            city="Springfield",
            state="",
            zip="62701",
        )
        assert format_user_address(no_state) == "123 Main St, Springfield 62701"

    def test_formats_company_address(self):
        assert format_company_address(self.company) == "456 Oak Ave, Metropolis, NY 10001"


class TestValidateNonEmpty:
    def test_throws_for_empty_string(self):
        with pytest.raises(ValueError, match="Field is required"):
            validate_non_empty("", "Field")

    def test_throws_for_whitespace_only(self):
        with pytest.raises(ValueError, match="Field is required"):
            validate_non_empty("   ", "Field")

    def test_does_not_throw_for_valid_string(self):
        validate_non_empty("hello", "Field")


class TestValidateAddress:
    def test_passes_for_valid_address(self):
        validate_address(HasAddress(street="1 Main", city="NYC", state="NY", zip="10001"))

    def test_throws_when_street_missing(self):
        with pytest.raises(ValueError, match="Street is required"):
            validate_address(HasAddress(street="", city="NYC", state="NY", zip="10001"))

    def test_throws_when_city_missing(self):
        with pytest.raises(ValueError, match="City is required"):
            validate_address(HasAddress(street="1 Main", city="", state="NY", zip="10001"))

    def test_throws_when_zip_missing(self):
        with pytest.raises(ValueError, match="ZIP code is required"):
            validate_address(HasAddress(street="1 Main", city="NYC", state="NY", zip=""))
