from dataclasses import dataclass


@dataclass
class HasAddress:
    street: str
    city: str
    state: str
    zip: str


@dataclass
class User(HasAddress):
    name: str


@dataclass
class Company(HasAddress):
    name: str


def format_address(street: str, city: str, state: str, zip_code: str) -> str:
    addr = f"{street}, {city}"
    if state:
        addr += f", {state}"
    addr += f" {zip_code}"
    return addr


def format_user_address(user: User) -> str:
    return format_address(user.street, user.city, user.state, user.zip)


def format_company_address(company: Company) -> str:
    return format_address(company.street, company.city, company.state, company.zip)


def validate_non_empty(value: str, field_name: str) -> None:
    if not value or value.strip() == "":
        raise ValueError(f"{field_name} is required")


def validate_address(address: HasAddress) -> None:
    validate_non_empty(address.street, "Street")
    validate_non_empty(address.city, "City")
    validate_non_empty(address.zip, "ZIP code")
