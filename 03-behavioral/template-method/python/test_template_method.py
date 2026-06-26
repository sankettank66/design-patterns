from io import StringIO
from template_method import CSVProcessor, JSONProcessor, DataProcessor


def test_csv_processor_process_in_order():
    processor = CSVProcessor()
    out = StringIO()
    import sys
    old_stdout = sys.stdout
    sys.stdout = out
    processor.process()
    sys.stdout = old_stdout
    lines = out.getvalue().strip().split("\n")
    assert lines == [
        "Loading CSV file",
        "Parsing comma-separated values",
        "Analyzing CSV data row by row",
        "Saving results to output",
    ]


def test_json_processor_process_in_order():
    processor = JSONProcessor()
    out = StringIO()
    import sys
    old_stdout = sys.stdout
    sys.stdout = out
    processor.process()
    sys.stdout = old_stdout
    lines = out.getvalue().strip().split("\n")
    assert lines == [
        "Loading JSON file",
        "Parsing JSON object tree",
        "Running generic analysis",
        "Saving results as JSON array",
    ]


def test_csv_uses_custom_analysis():
    assert CSVProcessor.analyze is not DataProcessor.analyze


def test_json_uses_default_analysis():
    assert JSONProcessor.analyze is DataProcessor.analyze
