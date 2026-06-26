import { Proxy, RealSubject } from "./Proxy";

describe("Proxy pattern", () => {
  beforeEach(() => {
    // Clear log output between tests by spying
    vi.restoreAllMocks();
  });

  it("creates RealSubject only when request is made (lazy initialization)", () => {
    const constructorSpy = vi.spyOn(console, "log");

    const proxy = new Proxy(true);
    expect(constructorSpy).not.toHaveBeenCalledWith(
      "RealSubject: constructor - expensive creation"
    );

    proxy.request();
    expect(constructorSpy).toHaveBeenCalledWith(
      "RealSubject: constructor - expensive creation"
    );
  });

  it("delegates request to RealSubject when access is allowed", () => {
    const proxy = new Proxy(true);
    const result = proxy.request();

    expect(result).toContain("RealSubject: handling request");
    expect(result).toContain("Proxy: delegating");
  });

  it("blocks request when access is denied and never creates RealSubject", () => {
    const constructorSpy = vi.spyOn(console, "log");

    const proxy = new Proxy(false);
    const result = proxy.request();

    expect(result).toBe("Proxy: access denied");
    expect(constructorSpy).not.toHaveBeenCalledWith(
      "RealSubject: constructor - expensive creation"
    );
  });
});
