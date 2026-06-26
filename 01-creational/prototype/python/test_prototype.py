import unittest
from prototype import Rectangle, Circle


class TestPrototype(unittest.TestCase):
    def test_clone_creates_different_object(self):
        rect = Rectangle(0, 0, "red", 10, 20)
        cloned = rect.clone()
        self.assertIsNot(cloned, rect)

    def test_cloned_object_has_same_properties(self):
        circle = Circle(5, 5, "blue", 15)
        cloned = circle.clone()
        self.assertEqual(cloned.x, circle.x)
        self.assertEqual(cloned.y, circle.y)
        self.assertEqual(cloned.color, circle.color)
        self.assertEqual(cloned.radius, circle.radius)
        self.assertEqual(cloned.draw(), circle.draw())

    def test_modifying_clone_does_not_affect_original(self):
        rect = Rectangle(1, 2, "green", 30, 40)
        cloned = rect.clone()
        cloned.x = 99
        cloned.color = "yellow"
        self.assertEqual(rect.x, 1)
        self.assertEqual(rect.color, "green")
        self.assertEqual(cloned.x, 99)
        self.assertEqual(cloned.color, "yellow")


if __name__ == "__main__":
    unittest.main()
