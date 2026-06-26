import pytest
from state import MediaPlayer


def test_starts_in_stopped_state():
    player = MediaPlayer()
    assert player.stop() == "Already stopped"


def test_transitions_from_stopped_to_playing():
    player = MediaPlayer()
    assert player.play() == "Playing"
    assert player.play() == "Already playing"


def test_transitions_from_playing_to_paused():
    player = MediaPlayer()
    player.play()
    assert player.pause() == "Paused"
    assert player.pause() == "Already paused"


def test_transitions_from_paused_back_to_playing():
    player = MediaPlayer()
    player.play()
    player.pause()
    assert player.play() == "Resumed"


def test_transitions_from_playing_to_stopped():
    player = MediaPlayer()
    player.play()
    assert player.stop() == "Stopped"
    assert player.stop() == "Already stopped"


def test_cannot_pause_when_stopped():
    player = MediaPlayer()
    assert player.pause() == "Cannot pause. Media is stopped"
