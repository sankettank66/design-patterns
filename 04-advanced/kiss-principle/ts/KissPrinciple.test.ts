import { overEngineeredFizzBuzz, simpleFizzBuzz } from "./KissPrinciple";

const expected = [
  "1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz",
  "11", "Fizz", "13", "14", "FizzBuzz",
];

describe("KISS Principle - FizzBuzz", () => {
  test("over-engineered version produces correct output", () => {
    expect(overEngineeredFizzBuzz(15)).toEqual(expected);
  });

  test("simple version produces correct output", () => {
    expect(simpleFizzBuzz(15)).toEqual(expected);
  });
});
