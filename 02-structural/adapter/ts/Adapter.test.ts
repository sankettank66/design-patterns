import { Target, Adaptee, Adapter } from "./Adapter";

describe("Adapter Pattern", () => {
  it("Adapter implements Target interface", () => {
    const adaptee = new Adaptee();
    const adapter = new Adapter(adaptee);
    const isTarget: Target = adapter;
    expect(isTarget).toBe(adapter);
  });

  it("Adapter.request() returns correctly translated response", () => {
    const adaptee = new Adaptee();
    const adapter = new Adapter(adaptee);

    expect(adaptee.specificRequest()).toBe("Specific request: €12.99");
    expect(adapter.request()).toBe("Adapted: Specific request: €12.99 -> $14.99");
  });

  it("Adapter works where Target is expected", () => {
    const adaptee = new Adaptee();
    const adapter = new Adapter(adaptee);

    function clientCode(target: Target): string {
      return target.request();
    }

    expect(clientCode(adapter)).toBe("Adapted: Specific request: €12.99 -> $14.99");
  });
});
