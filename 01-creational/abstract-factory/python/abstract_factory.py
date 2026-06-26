from abc import ABC, abstractmethod


class Button(ABC):
    @abstractmethod
    def paint(self) -> str:
        pass


class Checkbox(ABC):
    @abstractmethod
    def check(self) -> str:
        pass


class WinButton(Button):
    def paint(self) -> str:
        return "Rendered a Windows-style button"


class MacButton(Button):
    def paint(self) -> str:
        return "Rendered a macOS-style button"


class WinCheckbox(Checkbox):
    def check(self) -> str:
        return "Checked a Windows-style checkbox"


class MacCheckbox(Checkbox):
    def check(self) -> str:
        return "Checked a macOS-style checkbox"


class GUIFactory(ABC):
    @abstractmethod
    def create_button(self) -> Button:
        pass

    @abstractmethod
    def create_checkbox(self) -> Checkbox:
        pass


class WinFactory(GUIFactory):
    def create_button(self) -> Button:
        return WinButton()

    def create_checkbox(self) -> Checkbox:
        return WinCheckbox()


class MacFactory(GUIFactory):
    def create_button(self) -> Button:
        return MacButton()

    def create_checkbox(self) -> Checkbox:
        return MacCheckbox()


class Application:
    def __init__(self, factory: GUIFactory) -> None:
        self._button = factory.create_button()
        self._checkbox = factory.create_checkbox()

    def render(self) -> str:
        return f"{self._button.paint()}\n{self._checkbox.check()}"
