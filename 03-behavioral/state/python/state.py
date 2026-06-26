from abc import ABC, abstractmethod


class State(ABC):
    @abstractmethod
    def play(self) -> str:
        pass

    @abstractmethod
    def pause(self) -> str:
        pass

    @abstractmethod
    def stop(self) -> str:
        pass


class PlayingState(State):
    def __init__(self, player: "MediaPlayer") -> None:
        self._player = player

    def play(self) -> str:
        return "Already playing"

    def pause(self) -> str:
        self._player.set_state(self._player.paused_state)
        return "Paused"

    def stop(self) -> str:
        self._player.set_state(self._player.stopped_state)
        return "Stopped"


class PausedState(State):
    def __init__(self, player: "MediaPlayer") -> None:
        self._player = player

    def play(self) -> str:
        self._player.set_state(self._player.playing_state)
        return "Resumed"

    def pause(self) -> str:
        return "Already paused"

    def stop(self) -> str:
        self._player.set_state(self._player.stopped_state)
        return "Stopped"


class StoppedState(State):
    def __init__(self, player: "MediaPlayer") -> None:
        self._player = player

    def play(self) -> str:
        self._player.set_state(self._player.playing_state)
        return "Playing"

    def pause(self) -> str:
        return "Cannot pause. Media is stopped"

    def stop(self) -> str:
        return "Already stopped"


class MediaPlayer:
    def __init__(self) -> None:
        self.playing_state: State = PlayingState(self)
        self.paused_state: State = PausedState(self)
        self.stopped_state: State = StoppedState(self)
        self._current_state: State = self.stopped_state

    def set_state(self, state: State) -> None:
        self._current_state = state

    def play(self) -> str:
        return self._current_state.play()

    def pause(self) -> str:
        return self._current_state.pause()

    def stop(self) -> str:
        return self._current_state.stop()
