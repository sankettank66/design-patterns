import pytest
from chain_of_responsibility import InfoHandler, WarningHandler, ErrorHandler


@pytest.fixture
def chain():
    info = InfoHandler()
    warning = WarningHandler()
    error = ErrorHandler()
    info.set_next(warning).set_next(error)
    return info


class TestChainOfResponsibility:
    def test_info_handles_info_requests(self, chain):
        assert chain.handle('INFO') == 'InfoHandler: Handling INFO request'

    def test_warning_handles_warning_requests(self, chain):
        assert chain.handle('WARNING') == 'WarningHandler: Handling WARNING request'

    def test_error_handles_error_requests(self, chain):
        assert chain.handle('ERROR') == 'ErrorHandler: Handling ERROR request'

    def test_unhandled_requests_return_none(self, chain):
        assert chain.handle('DEBUG') is None

    def test_chain_passes_correctly(self, chain):
        assert chain.handle('INFO') == 'InfoHandler: Handling INFO request'
        assert chain.handle('WARNING') == 'WarningHandler: Handling WARNING request'
        assert chain.handle('ERROR') == 'ErrorHandler: Handling ERROR request'
