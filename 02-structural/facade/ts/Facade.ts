class Amplifier {
  on(): void { console.log("Amplifier on"); }
  off(): void { console.log("Amplifier off"); }
  setVolume(level: number): void { console.log(`Amplifier volume set to ${level}`); }
}

class DvdPlayer {
  on(): void { console.log("DVD Player on"); }
  off(): void { console.log("DVD Player off"); }
  play(movie: string): void { console.log(`Playing movie: ${movie}`); }
  stop(): void { console.log("DVD Player stopped"); }
}

class Projector {
  on(): void { console.log("Projector on"); }
  off(): void { console.log("Projector off"); }
  wideScreenMode(): void { console.log("Projector in widescreen mode"); }
}

class Screen {
  down(): void { console.log("Screen down"); }
  up(): void { console.log("Screen up"); }
}

class TheaterLights {
  dim(level: number): void { console.log(`Lights dimmed to ${level}%`); }
  on(): void { console.log("Lights on"); }
}

class HomeTheaterFacade {
  constructor(
    private amplifier: Amplifier,
    private dvdPlayer: DvdPlayer,
    private projector: Projector,
    private screen: Screen,
    private lights: TheaterLights
  ) {}

  watchMovie(movie: string): void {
    this.lights.dim(10);
    this.screen.down();
    this.projector.on();
    this.projector.wideScreenMode();
    this.amplifier.on();
    this.amplifier.setVolume(11);
    this.dvdPlayer.on();
    this.dvdPlayer.play(movie);
  }

  endMovie(): void {
    this.dvdPlayer.stop();
    this.dvdPlayer.off();
    this.amplifier.off();
    this.projector.off();
    this.screen.up();
    this.lights.on();
  }
}

export { Amplifier, DvdPlayer, Projector, Screen, TheaterLights, HomeTheaterFacade };
