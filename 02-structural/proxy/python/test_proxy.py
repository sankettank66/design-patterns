from unittest.mock import patch

from proxy import Proxy, RealSubject


class TestProxy:
    def test_creates_real_subject_only_on_request(self):
        with patch("builtins.print") as mock_print:
            proxy = Proxy(True)
            assert not any(
                "RealSubject: __init__ - expensive creation" in str(call)
                for call in mock_print.call_args_list
            )

            proxy.request()
            mock_print.assert_any_call(
                "RealSubject: __init__ - expensive creation"
            )

    def test_delegates_request_when_access_allowed(self):
        proxy = Proxy(True)
        result = proxy.request()

        assert "RealSubject: handling request" in result
        assert "Proxy: delegating" in result

    def test_blocks_request_when_access_denied(self):
        with patch("builtins.print") as mock_print:
            proxy = Proxy(False)
            result = proxy.request()

            assert result == "Proxy: access denied"
            assert not any(
                "RealSubject: __init__ - expensive creation" in str(call)
                for call in mock_print.call_args_list
            )
