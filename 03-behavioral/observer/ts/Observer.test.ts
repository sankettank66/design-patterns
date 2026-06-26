import { WeatherStation, PhoneDisplay, WindowDisplay } from "./Observer";

test("observers are notified on state change", () => {
  const station = new WeatherStation();
  const phone = new PhoneDisplay();
  const windowDisplay = new WindowDisplay();

  station.attach(phone);
  station.attach(windowDisplay);

  station.measurements = { temperature: 25, humidity: 60, pressure: 1013 };

  expect(phone.data).toEqual({ temperature: 25, humidity: 60, pressure: 1013 });
  expect(windowDisplay.data).toEqual({ temperature: 25, humidity: 60, pressure: 1013 });
});

test("detaching stops notifications", () => {
  const station = new WeatherStation();
  const phone = new PhoneDisplay();
  const windowDisplay = new WindowDisplay();

  station.attach(phone);
  station.attach(windowDisplay);
  station.detach(phone);

  station.measurements = { temperature: 30, humidity: 50, pressure: 1010 };

  expect(phone.data).toBeNull();
  expect(windowDisplay.data).toEqual({ temperature: 30, humidity: 50, pressure: 1010 });
});
