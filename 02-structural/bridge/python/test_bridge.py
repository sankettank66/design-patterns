import pytest
from bridge import TV, Radio, Remote, AdvancedRemote


def test_remote_works_with_tv():
    tv = TV()
    remote = Remote(tv)

    assert tv.is_enabled() is False
    remote.toggle_power()
    assert tv.is_enabled() is True
    remote.toggle_power()
    assert tv.is_enabled() is False

    initial_volume = tv.get_volume()
    remote.volume_up()
    assert tv.get_volume() == initial_volume + 10
    remote.volume_down()
    assert tv.get_volume() == initial_volume


def test_remote_works_with_radio():
    radio = Radio()
    remote = Remote(radio)

    assert radio.is_enabled() is False
    remote.toggle_power()
    assert radio.is_enabled() is True

    initial_volume = radio.get_volume()
    remote.volume_down()
    assert radio.get_volume() == initial_volume - 10


def test_advanced_remote_mute():
    tv = TV()
    advanced_remote = AdvancedRemote(tv)

    tv.enable()
    tv.set_volume(50)
    advanced_remote.mute()
    assert tv.get_volume() == 0

    radio = Radio()
    advanced_radio_remote = AdvancedRemote(radio)
    radio.set_volume(30)
    advanced_radio_remote.mute()
    assert radio.get_volume() == 0
