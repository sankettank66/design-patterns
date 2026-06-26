from abc import ABC, abstractmethod


class DataProcessor(ABC):
    def process(self) -> None:
        self.load_data()
        self.parse_data()
        self.analyze()
        self.save_results()

    @abstractmethod
    def load_data(self) -> None:
        pass

    @abstractmethod
    def parse_data(self) -> None:
        pass

    def analyze(self) -> None:
        print("Running generic analysis")

    def save_results(self) -> None:
        print("Saving results to output")


class CSVProcessor(DataProcessor):
    def load_data(self) -> None:
        print("Loading CSV file")

    def parse_data(self) -> None:
        print("Parsing comma-separated values")

    def analyze(self) -> None:
        print("Analyzing CSV data row by row")


class JSONProcessor(DataProcessor):
    def load_data(self) -> None:
        print("Loading JSON file")

    def parse_data(self) -> None:
        print("Parsing JSON object tree")

    def save_results(self) -> None:
        print("Saving results as JSON array")
