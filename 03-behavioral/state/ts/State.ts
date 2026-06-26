interface State {
  play(): string;
  pause(): string;
  stop(): string;
}

class PlayingState implements State {
  constructor(private player: MediaPlayer) {}

  play(): string {
    return "Already playing";
  }

  pause(): string {
    this.player.setState(this.player.pausedState);
    return "Paused";
  }

  stop(): string {
    this.player.setState(this.player.stoppedState);
    return "Stopped";
  }
}

class PausedState implements State {
  constructor(private player: MediaPlayer) {}

  play(): string {
    this.player.setState(this.player.playingState);
    return "Resumed";
  }

  pause(): string {
    return "Already paused";
  }

  stop(): string {
    this.player.setState(this.player.stoppedState);
    return "Stopped";
  }
}

class StoppedState implements State {
  constructor(private player: MediaPlayer) {}

  play(): string {
    this.player.setState(this.player.playingState);
    return "Playing";
  }

  pause(): string {
    return "Cannot pause. Media is stopped";
  }

  stop(): string {
    return "Already stopped";
  }
}

class MediaPlayer {
  public playingState: State;
  public pausedState: State;
  public stoppedState: State;
  private currentState: State;

  constructor() {
    this.playingState = new PlayingState(this);
    this.pausedState = new PausedState(this);
    this.stoppedState = new StoppedState(this);
    this.currentState = this.stoppedState;
  }

  setState(state: State): void {
    this.currentState = state;
  }

  play(): string {
    return this.currentState.play();
  }

  pause(): string {
    return this.currentState.pause();
  }

  stop(): string {
    return this.currentState.stop();
  }
}

export { State, MediaPlayer };
