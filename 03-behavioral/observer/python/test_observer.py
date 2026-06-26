import pytest
from observer import WeatherStation, PhoneDisplay, WindowDisplay


def test_observers_are_notified_on_state_change():
    station = WeatherStation()
    phone = PhoneDisplay()
    window = WindowDisplay()

    station.attach(phone)
    station.attach(window)

    station.set_measurements(25, 60, 1013)

    assert phone.data == {"temperature": 25, "humidity": 60, "pressure": 1013}
    assert window.data == {"temperature": 25, "humidity": 60, "pressure": 1013}


def test_detaching_stops_notifications():
    station = WeatherStation()
    phone = PhoneDisplay()
    window = WindowDisplay()

    station.attach(phone)
    station.attach(window)
    station.detach(phone)

    station.set_measurements(30, 50, 1010)

    assert phone.data is None
    assert window.data == {"temperature": 30, "humidity": 50, "pressure": 1010}
