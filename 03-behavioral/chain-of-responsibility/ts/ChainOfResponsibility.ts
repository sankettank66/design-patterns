interface Handler {
  setNext(handler: Handler): Handler;
  handle(request: string): string | null;
}

abstract class AbstractHandler implements Handler {
  private next: Handler | null = null;

  public setNext(handler: Handler): Handler {
    this.next = handler;
    return handler;
  }

  public handle(request: string): string | null {
    if (this.next) {
      return this.next.handle(request);
    }
    return null;
  }
}

class InfoHandler extends AbstractHandler {
  public handle(request: string): string | null {
    if (request === 'INFO') {
      return `InfoHandler: Handling ${request} request`;
    }
    return super.handle(request);
  }
}

class WarningHandler extends AbstractHandler {
  public handle(request: string): string | null {
    if (request === 'WARNING') {
      return `WarningHandler: Handling ${request} request`;
    }
    return super.handle(request);
  }
}

class ErrorHandler extends AbstractHandler {
  public handle(request: string): string | null {
    if (request === 'ERROR') {
      return `ErrorHandler: Handling ${request} request`;
    }
    return super.handle(request);
  }
}

export { Handler, InfoHandler, WarningHandler, ErrorHandler };
