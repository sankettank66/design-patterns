from typing import Final


class Amplifier:
    def on(self) -> None:
        print("Amplifier on")

    def off(self) -> None:
        print("Amplifier off")

    def set_volume(self, level: int) -> None:
        print(f"Amplifier volume set to {level}")


class DvdPlayer:
    def on(self) -> None:
        print("DVD Player on")

    def off(self) -> None:
        print("DVD Player off")

    def play(self, movie: str) -> None:
        print(f"Playing movie: {movie}")

    def stop(self) -> None:
        print("DVD Player stopped")


class Projector:
    def on(self) -> None:
        print("Projector on")

    def off(self) -> None:
        print("Projector off")

    def wide_screen_mode(self) -> None:
        print("Projector in widescreen mode")


class Screen:
    def down(self) -> None:
        print("Screen down")

    def up(self) -> None:
        print("Screen up")


class TheaterLights:
    def dim(self, level: int) -> None:
        print(f"Lights dimmed to {level}%")

    def on(self) -> None:
        print("Lights on")


class HomeTheaterFacade:
    def __init__(
        self,
        amplifier: Amplifier,
        dvd_player: DvdPlayer,
        projector: Projector,
        screen: Screen,
        lights: TheaterLights,
    ) -> None:
        self._amplifier: Final = amplifier
        self._dvd_player: Final = dvd_player
        self._projector: Final = projector
        self._screen: Final = screen
        self._lights: Final = lights

    def watch_movie(self, movie: str) -> None:
        self._lights.dim(10)
        self._screen.down()
        self._projector.on()
        self._projector.wide_screen_mode()
        self._amplifier.on()
        self._amplifier.set_volume(11)
        self._dvd_player.on()
        self._dvd_player.play(movie)

    def end_movie(self) -> None:
        self._dvd_player.stop()
        self._dvd_player.off()
        self._amplifier.off()
        self._projector.off()
        self._screen.up()
        self._lights.on()
