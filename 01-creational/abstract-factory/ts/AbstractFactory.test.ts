import {
  Application,
  WinButton,
  MacButton,
  WinCheckbox,
  MacCheckbox,
  WinFactory,
  MacFactory,
  GUIFactory,
} from "./AbstractFactory";

function describe(name: string, fn: () => void): void {
  console.log(`\n${name}`);
  fn();
}

function it(name: string, fn: () => void): void {
  console.log(`  ✓ ${name}`);
  fn();
}

function assertEqual(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`Expected "${expected}", but got "${actual}"`);
  }
}

function assertInstanceOf(obj: unknown, type: new (...args: unknown[]) => unknown): void {
  if (!(obj instanceof type)) {
    throw new Error(`Expected object to be instance of ${type.name}`);
  }
}

function assertTrue(value: boolean): void {
  if (!value) {
    throw new Error("Expected true, but got false");
  }
}

describe("Abstract Factory Pattern", () => {
  describe("WinFactory", () => {
    it("creates a WinButton", () => {
      const factory: GUIFactory = new WinFactory();
      const button = factory.createButton();
      assertInstanceOf(button, WinButton);
      assertEqual(button.paint(), "Rendered a Windows-style button");
    });

    it("creates a WinCheckbox", () => {
      const factory: GUIFactory = new WinFactory();
      const checkbox = factory.createCheckbox();
      assertInstanceOf(checkbox, WinCheckbox);
      assertEqual(checkbox.check(), "Checked a Windows-style checkbox");
    });
  });

  describe("MacFactory", () => {
    it("creates a MacButton", () => {
      const factory: GUIFactory = new MacFactory();
      const button = factory.createButton();
      assertInstanceOf(button, MacButton);
      assertEqual(button.paint(), "Rendered a macOS-style button");
    });

    it("creates a MacCheckbox", () => {
      const factory: GUIFactory = new MacFactory();
      const checkbox = factory.createCheckbox();
      assertInstanceOf(checkbox, MacCheckbox);
      assertEqual(checkbox.check(), "Checked a macOS-style checkbox");
    });
  });

  describe("Application", () => {
    it("creates consistent Windows product family", () => {
      const app = new Application(new WinFactory());
      const output = app.render();
      assertTrue(output.includes("Windows-style button"));
      assertTrue(output.includes("Windows-style checkbox"));
    });

    it("creates consistent macOS product family", () => {
      const app = new Application(new MacFactory());
      const output = app.render();
      assertTrue(output.includes("macOS-style button"));
      assertTrue(output.includes("macOS-style checkbox"));
    });
  });
});
