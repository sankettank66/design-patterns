from unittest.mock import Mock

from facade import Amplifier, DvdPlayer, HomeTheaterFacade, Projector, Screen, TheaterLights


class TestHomeTheaterFacade:
    def setup_method(self) -> None:
        self.amplifier = Mock(spec=Amplifier)
        self.dvd_player = Mock(spec=DvdPlayer)
        self.projector = Mock(spec=Projector)
        self.screen = Mock(spec=Screen)
        self.lights = Mock(spec=TheaterLights)
        self.facade = HomeTheaterFacade(
            self.amplifier, self.dvd_player, self.projector, self.screen, self.lights
        )

    def test_watch_movie_calls_subsystems_in_order(self) -> None:
        self.facade.watch_movie("Inception")

        self.lights.dim.assert_called_once_with(10)
        self.screen.down.assert_called_once()
        self.projector.on.assert_called_once()
        self.projector.wide_screen_mode.assert_called_once()
        self.amplifier.on.assert_called_once()
        self.amplifier.set_volume.assert_called_once_with(11)
        self.dvd_player.on.assert_called_once()
        self.dvd_player.play.assert_called_once_with("Inception")

    def test_end_movie_calls_subsystems_in_order(self) -> None:
        self.facade.end_movie()

        self.dvd_player.stop.assert_called_once()
        self.dvd_player.off.assert_called_once()
        self.amplifier.off.assert_called_once()
        self.projector.off.assert_called_once()
        self.screen.up.assert_called_once()
        self.lights.on.assert_called_once()
