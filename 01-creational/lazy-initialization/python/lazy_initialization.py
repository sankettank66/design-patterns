class HeavyResource:
    def __init__(self) -> None:
        count = 0
        while count < 10_000_000:
            count += 1

    def process_data(self) -> str:
        return 'Data processed by HeavyResource'


class LazyLoader:
    def __init__(self) -> None:
        self._resource: HeavyResource | None = None

    @property
    def resource(self) -> HeavyResource:
        if self._resource is None:
            self._resource = HeavyResource()
        return self._resource

    def is_loaded(self) -> bool:
        return self._resource is not None
