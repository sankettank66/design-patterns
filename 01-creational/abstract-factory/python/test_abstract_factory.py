import unittest

from abstract_factory import (
    Application,
    Button,
    Checkbox,
    GUIFactory,
    MacButton,
    MacCheckbox,
    MacFactory,
    WinButton,
    WinCheckbox,
    WinFactory,
)


class TestAbstractFactory(unittest.TestCase):
    class TestWinFactory(unittest.TestCase):
        def test_creates_win_button(self):
            factory: GUIFactory = WinFactory()
            button = factory.create_button()
            self.assertIsInstance(button, WinButton)
            self.assertEqual(button.paint(), "Rendered a Windows-style button")

        def test_creates_win_checkbox(self):
            factory: GUIFactory = WinFactory()
            checkbox = factory.create_checkbox()
            self.assertIsInstance(checkbox, WinCheckbox)
            self.assertEqual(checkbox.check(), "Checked a Windows-style checkbox")

    class TestMacFactory(unittest.TestCase):
        def test_creates_mac_button(self):
            factory: GUIFactory = MacFactory()
            button = factory.create_button()
            self.assertIsInstance(button, MacButton)
            self.assertEqual(button.paint(), "Rendered a macOS-style button")

        def test_creates_mac_checkbox(self):
            factory: GUIFactory = MacFactory()
            checkbox = factory.create_checkbox()
            self.assertIsInstance(checkbox, MacCheckbox)
            self.assertEqual(checkbox.check(), "Checked a macOS-style checkbox")

    class TestApplication(unittest.TestCase):
        def test_creates_consistent_windows_family(self):
            app = Application(WinFactory())
            output = app.render()
            self.assertIn("Windows-style button", output)
            self.assertIn("Windows-style checkbox", output)

        def test_creates_consistent_macos_family(self):
            app = Application(MacFactory())
            output = app.render()
            self.assertIn("macOS-style button", output)
            self.assertIn("macOS-style checkbox", output)


if __name__ == "__main__":
    unittest.main()
