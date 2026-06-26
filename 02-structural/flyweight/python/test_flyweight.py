from flyweight import CharacterFactory


class TestCharacterFactory:
    def test_same_instance_for_same_char_font_size(self):
        factory = CharacterFactory()
        a1 = factory.get_character('a', 'Arial', 12)
        a2 = factory.get_character('a', 'Arial', 12)
        assert a1 is a2
        assert factory.pool_size == 1

    def test_different_instances_for_different_chars(self):
        factory = CharacterFactory()
        a = factory.get_character('a', 'Arial', 12)
        b = factory.get_character('b', 'Arial', 12)
        assert a is not b
        assert factory.pool_size == 2

    def test_different_instances_for_different_fonts(self):
        factory = CharacterFactory()
        a1 = factory.get_character('a', 'Arial', 12)
        a2 = factory.get_character('a', 'Times', 12)
        assert a1 is not a2
        assert factory.pool_size == 2

    def test_different_instances_for_different_sizes(self):
        factory = CharacterFactory()
        a1 = factory.get_character('a', 'Arial', 12)
        a2 = factory.get_character('a', 'Arial', 14)
        assert a1 is not a2
        assert factory.pool_size == 2
