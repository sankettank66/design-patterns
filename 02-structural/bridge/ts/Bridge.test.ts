import { describe, it, expect } from "vitest";
import { TV, Radio, Remote, AdvancedRemote } from "./Bridge";

describe("Bridge pattern", () => {
  it("Remote works with TV", () => {
    const tv = new TV();
    const remote = new Remote(tv);

    expect(tv.isEnabled()).toBe(false);
    remote.togglePower();
    expect(tv.isEnabled()).toBe(true);
    remote.togglePower();
    expect(tv.isEnabled()).toBe(false);

    const initialVolume = tv.getVolume();
    remote.volumeUp();
    expect(tv.getVolume()).toBe(initialVolume + 10);
    remote.volumeDown();
    expect(tv.getVolume()).toBe(initialVolume);
  });

  it("Remote works with Radio", () => {
    const radio = new Radio();
    const remote = new Remote(radio);

    expect(radio.isEnabled()).toBe(false);
    remote.togglePower();
    expect(radio.isEnabled()).toBe(true);

    const initialVolume = radio.getVolume();
    remote.volumeDown();
    expect(radio.getVolume()).toBe(initialVolume - 10);
  });

  it("AdvancedRemote mute functionality", () => {
    const tv = new TV();
    const advancedRemote = new AdvancedRemote(tv);

    tv.enable();
    tv.setVolume(50);
    advancedRemote.mute();
    expect(tv.getVolume()).toBe(0);

    const radio = new Radio();
    const advancedRadioRemote = new AdvancedRemote(radio);
    radio.setVolume(30);
    advancedRadioRemote.mute();
    expect(radio.getVolume()).toBe(0);
  });
});
