import { CSVProcessor, JSONProcessor } from "./TemplateMethod";

describe("TemplateMethod", () => {
  it("CSVProcessor calls process steps in order", () => {
    const logs: string[] = [];
    const originalLog = console.log;
    console.log = (msg: string) => logs.push(msg);

    const processor = new CSVProcessor();
    processor.process();

    expect(logs).toEqual([
      "Loading CSV file",
      "Parsing comma-separated values",
      "Analyzing CSV data row by row",
      "Saving results to output",
    ]);

    console.log = originalLog;
  });

  it("JSONProcessor calls process steps in order", () => {
    const logs: string[] = [];
    const originalLog = console.log;
    console.log = (msg: string) => logs.push(msg);

    const processor = new JSONProcessor();
    processor.process();

    expect(logs).toEqual([
      "Loading JSON file",
      "Parsing JSON object tree",
      "Running generic analysis",
      "Saving results as JSON array",
    ]);

    console.log = originalLog;
  });
});
