interface Observer {
  update(data: any): void;
}

interface Subject {
  attach(o: Observer): void;
  detach(o: Observer): void;
  notify(): void;
}

class WeatherStation implements Subject {
  private observers: Observer[] = [];
  private _temperature: number = 0;
  private _humidity: number = 0;
  private _pressure: number = 0;

  get temperature(): number {
    return this._temperature;
  }

  get humidity(): number {
    return this._humidity;
  }

  get pressure(): number {
    return this._pressure;
  }

  set measurements({ temperature, humidity, pressure }: { temperature: number; humidity: number; pressure: number }) {
    this._temperature = temperature;
    this._humidity = humidity;
    this._pressure = pressure;
    this.notify();
  }

  attach(o: Observer): void {
    if (!this.observers.includes(o)) {
      this.observers.push(o);
    }
  }

  detach(o: Observer): void {
    const index = this.observers.indexOf(o);
    if (index !== -1) {
      this.observers.splice(index, 1);
    }
  }

  notify(): void {
    const data = {
      temperature: this._temperature,
      humidity: this._humidity,
      pressure: this._pressure,
    };
    for (const observer of this.observers) {
      observer.update(data);
    }
  }
}

class PhoneDisplay implements Observer {
  public data: any = null;

  update(data: any): void {
    this.data = data;
  }
}

class WindowDisplay implements Observer {
  public data: any = null;

  update(data: any): void {
    this.data = data;
  }
}

export { Observer, Subject, WeatherStation, PhoneDisplay, WindowDisplay };
