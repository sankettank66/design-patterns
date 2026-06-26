from abc import ABC, abstractmethod


class Observer(ABC):
    @abstractmethod
    def update(self, data: dict) -> None:
        pass


class Subject(ABC):
    @abstractmethod
    def attach(self, o: Observer) -> None:
        pass

    @abstractmethod
    def detach(self, o: Observer) -> None:
        pass

    @abstractmethod
    def notify(self) -> None:
        pass


class WeatherStation(Subject):
    def __init__(self) -> None:
        self._observers: list[Observer] = []
        self._temperature: float = 0.0
        self._humidity: float = 0.0
        self._pressure: float = 0.0

    @property
    def temperature(self) -> float:
        return self._temperature

    @property
    def humidity(self) -> float:
        return self._humidity

    @property
    def pressure(self) -> float:
        return self._pressure

    def set_measurements(self, temperature: float, humidity: float, pressure: float) -> None:
        self._temperature = temperature
        self._humidity = humidity
        self._pressure = pressure
        self.notify()

    def attach(self, o: Observer) -> None:
        if o not in self._observers:
            self._observers.append(o)

    def detach(self, o: Observer) -> None:
        if o in self._observers:
            self._observers.remove(o)

    def notify(self) -> None:
        data = {
            "temperature": self._temperature,
            "humidity": self._humidity,
            "pressure": self._pressure,
        }
        for observer in self._observers:
            observer.update(data)


class PhoneDisplay(Observer):
    def __init__(self) -> None:
        self.data: dict | None = None

    def update(self, data: dict) -> None:
        self.data = data


class WindowDisplay(Observer):
    def __init__(self) -> None:
        self.data: dict | None = None

    def update(self, data: dict) -> None:
        self.data = data
