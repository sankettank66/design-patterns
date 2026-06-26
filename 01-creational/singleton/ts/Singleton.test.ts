import { Singleton } from "./Singleton";

describe("Singleton", () => {
  it("should return an object from getInstance()", () => {
    const instance = Singleton.getInstance();
    expect(instance).toBeDefined();
    expect(typeof instance).toBe("object");
  });

  it("should return the same instance on multiple calls", () => {
    const instance1 = Singleton.getInstance();
    const instance2 = Singleton.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should return the expected string from someBusinessLogic()", () => {
    const instance = Singleton.getInstance();
    const result = instance.someBusinessLogic();
    expect(result).toBe(
      "Executing business logic on the singleton instance"
    );
  });
});
