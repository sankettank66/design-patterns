interface Subject {
  request(): string;
}

class RealSubject implements Subject {
  constructor() {
    console.log("RealSubject: constructor - expensive creation");
  }

  request(): string {
    return "RealSubject: handling request";
  }
}

class Proxy implements Subject {
  private realSubject: RealSubject | null = null;
  private accessAllowed: boolean;

  constructor(accessAllowed: boolean = true) {
    this.accessAllowed = accessAllowed;
  }

  request(): string {
    if (!this.accessAllowed) {
      return "Proxy: access denied";
    }

    if (this.realSubject === null) {
      this.realSubject = new RealSubject();
    }

    return `Proxy: delegating to RealSubject\n${this.realSubject.request()}`;
  }
}

export { Subject, RealSubject, Proxy };
