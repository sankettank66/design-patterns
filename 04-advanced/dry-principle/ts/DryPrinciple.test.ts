import {
  formatUserAddress,
  formatCompanyAddress,
  validateAddress,
  validateNonEmpty,
  User,
  Company,
} from "./DryPrinciple";

describe("formatAddress", () => {
  const user: User = {
    name: "Alice",
    street: "123 Main St",
    city: "Springfield",
    state: "IL",
    zip: "62701",
  };

  const company: Company = {
    name: "Acme Corp",
    street: "456 Oak Ave",
    city: "Metropolis",
    state: "NY",
    zip: "10001",
  };

  test("formats user address with state", () => {
    expect(formatUserAddress(user)).toBe("123 Main St, Springfield, IL 62701");
  });

  test("formats user address without state", () => {
    const noState: User = { ...user, state: "" };
    expect(formatUserAddress(noState)).toBe("123 Main St, Springfield 62701");
  });

  test("formats company address", () => {
    expect(formatCompanyAddress(company)).toBe("456 Oak Ave, Metropolis, NY 10001");
  });
});

describe("validateNonEmpty", () => {
  test("throws for empty string", () => {
    expect(() => validateNonEmpty("", "Field")).toThrow("Field is required");
  });

  test("throws for whitespace-only string", () => {
    expect(() => validateNonEmpty("   ", "Field")).toThrow("Field is required");
  });

  test("does not throw for valid string", () => {
    expect(() => validateNonEmpty("hello", "Field")).not.toThrow();
  });
});

describe("validateAddress", () => {
  const valid = { street: "1 Main", city: "NYC", state: "NY", zip: "10001" };

  test("passes for valid address", () => {
    expect(() => validateAddress(valid)).not.toThrow();
  });

  test("throws when street is missing", () => {
    expect(() => validateAddress({ ...valid, street: "" })).toThrow("Street is required");
  });

  test("throws when city is missing", () => {
    expect(() => validateAddress({ ...valid, city: "" })).toThrow("City is required");
  });

  test("throws when zip is missing", () => {
    expect(() => validateAddress({ ...valid, zip: "" })).toThrow("ZIP code is required");
  });
});
