class HeavyResource {
  constructor() {
    let count = 0;
    while (count < 1e8) {
      count++;
    }
  }

  processData(): string {
    return 'Data processed by HeavyResource';
  }
}

class LazyLoader {
  private _resource: HeavyResource | null = null;

  getResource(): HeavyResource {
    if (this._resource === null) {
      this._resource = new HeavyResource();
    }
    return this._resource;
  }

  isLoaded(): boolean {
    return this._resource !== null;
  }
}

export { HeavyResource, LazyLoader };
