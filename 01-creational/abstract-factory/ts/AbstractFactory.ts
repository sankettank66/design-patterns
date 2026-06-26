interface Button {
  paint(): string;
}

interface Checkbox {
  check(): string;
}

class WinButton implements Button {
  paint(): string {
    return "Rendered a Windows-style button";
  }
}

class MacButton implements Button {
  paint(): string {
    return "Rendered a macOS-style button";
  }
}

class WinCheckbox implements Checkbox {
  check(): string {
    return "Checked a Windows-style checkbox";
  }
}

class MacCheckbox implements Checkbox {
  check(): string {
    return "Checked a macOS-style checkbox";
  }
}

interface GUIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

class WinFactory implements GUIFactory {
  createButton(): Button {
    return new WinButton();
  }

  createCheckbox(): Checkbox {
    return new WinCheckbox();
  }
}

class MacFactory implements GUIFactory {
  createButton(): Button {
    return new MacButton();
  }

  createCheckbox(): Checkbox {
    return new MacCheckbox();
  }
}

class Application {
  private button: Button;
  private checkbox: Checkbox;

  constructor(factory: GUIFactory) {
    this.button = factory.createButton();
    this.checkbox = factory.createCheckbox();
  }

  render(): string {
    return `${this.button.paint()}\n${this.checkbox.check()}`;
  }
}

export {
  Button,
  Checkbox,
  WinButton,
  MacButton,
  WinCheckbox,
  MacCheckbox,
  GUIFactory,
  WinFactory,
  MacFactory,
  Application,
};
