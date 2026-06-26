import { describe, it, expect } from '@jest/globals';
import { MediaPlayer } from "./State";

describe("MediaPlayer state transitions", () => {
  it("starts in stopped state", () => {
    const player = new MediaPlayer();
    expect(player.stop()).toBe("Already stopped");
  });

  it("transitions from stopped to playing", () => {
    const player = new MediaPlayer();
    expect(player.play()).toBe("Playing");
    expect(player.play()).toBe("Already playing");
  });

  it("transitions from playing to paused", () => {
    const player = new MediaPlayer();
    player.play();
    expect(player.pause()).toBe("Paused");
    expect(player.pause()).toBe("Already paused");
  });

  it("transitions from paused back to playing", () => {
    const player = new MediaPlayer();
    player.play();
    player.pause();
    expect(player.play()).toBe("Resumed");
  });

  it("transitions from playing to stopped", () => {
    const player = new MediaPlayer();
    player.play();
    expect(player.stop()).toBe("Stopped");
    expect(player.stop()).toBe("Already stopped");
  });

  it("cannot pause when stopped", () => {
    const player = new MediaPlayer();
    expect(player.pause()).toBe("Cannot pause. Media is stopped");
  });
});
