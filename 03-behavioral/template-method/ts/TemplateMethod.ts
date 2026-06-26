abstract class DataProcessor {
  process(): void {
    this.loadData();
    this.parseData();
    this.analyze();
    this.saveResults();
  }

  protected abstract loadData(): void;

  protected abstract parseData(): void;

  protected analyze(): void {
    console.log("Running generic analysis");
  }

  protected saveResults(): void {
    console.log("Saving results to output");
  }
}

class CSVProcessor extends DataProcessor {
  protected loadData(): void {
    console.log("Loading CSV file");
  }

  protected parseData(): void {
    console.log("Parsing comma-separated values");
  }

  protected analyze(): void {
    console.log("Analyzing CSV data row by row");
  }
}

class JSONProcessor extends DataProcessor {
  protected loadData(): void {
    console.log("Loading JSON file");
  }

  protected parseData(): void {
    console.log("Parsing JSON object tree");
  }

  protected saveResults(): void {
    console.log("Saving results as JSON array");
  }
}

export { DataProcessor, CSVProcessor, JSONProcessor };
