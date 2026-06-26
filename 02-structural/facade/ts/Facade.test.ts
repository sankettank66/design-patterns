import { Amplifier, DvdPlayer, Projector, Screen, TheaterLights, HomeTheaterFacade } from "./Facade";

describe("HomeTheaterFacade", () => {
  let amplifier: Amplifier;
  let dvdPlayer: DvdPlayer;
  let projector: Projector;
  let screen: Screen;
  let lights: TheaterLights;
  let facade: HomeTheaterFacade;

  beforeEach(() => {
    amplifier = new Amplifier();
    dvdPlayer = new DvdPlayer();
    projector = new Projector();
    screen = new Screen();
    lights = new TheaterLights();
    facade = new HomeTheaterFacade(amplifier, dvdPlayer, projector, screen, lights);
  });

  it("should call subsystems in correct order for watchMovie", () => {
    const log: string[] = [];
    jest.spyOn(lights, "dim").mockImplementation(() => log.push("lights.dim"));
    jest.spyOn(screen, "down").mockImplementation(() => log.push("screen.down"));
    jest.spyOn(projector, "on").mockImplementation(() => log.push("projector.on"));
    jest.spyOn(projector, "wideScreenMode").mockImplementation(() => log.push("projector.wideScreenMode"));
    jest.spyOn(amplifier, "on").mockImplementation(() => log.push("amplifier.on"));
    jest.spyOn(amplifier, "setVolume").mockImplementation(() => log.push("amplifier.setVolume"));
    jest.spyOn(dvdPlayer, "on").mockImplementation(() => log.push("dvdPlayer.on"));
    jest.spyOn(dvdPlayer, "play").mockImplementation(() => log.push("dvdPlayer.play"));

    facade.watchMovie("Inception");

    expect(log).toEqual([
      "lights.dim",
      "screen.down",
      "projector.on",
      "projector.wideScreenMode",
      "amplifier.on",
      "amplifier.setVolume",
      "dvdPlayer.on",
      "dvdPlayer.play",
    ]);
  });

  it("should call subsystems in correct order for endMovie", () => {
    const log: string[] = [];
    jest.spyOn(dvdPlayer, "stop").mockImplementation(() => log.push("dvdPlayer.stop"));
    jest.spyOn(dvdPlayer, "off").mockImplementation(() => log.push("dvdPlayer.off"));
    jest.spyOn(amplifier, "off").mockImplementation(() => log.push("amplifier.off"));
    jest.spyOn(projector, "off").mockImplementation(() => log.push("projector.off"));
    jest.spyOn(screen, "up").mockImplementation(() => log.push("screen.up"));
    jest.spyOn(lights, "on").mockImplementation(() => log.push("lights.on"));

    facade.endMovie();

    expect(log).toEqual([
      "dvdPlayer.stop",
      "dvdPlayer.off",
      "amplifier.off",
      "projector.off",
      "screen.up",
      "lights.on",
    ]);
  });
});
