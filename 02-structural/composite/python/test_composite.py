from composite import File, Directory


class TestComposite:
    def test_file_returns_correct_name_and_size(self):
        file = File("readme.txt", 100)
        assert file.get_name() == "readme.txt"
        assert file.get_size() == 100

    def test_directory_contains_files_and_returns_summed_size(self):
        directory = Directory("docs")
        directory.add(File("a.txt", 10))
        directory.add(File("b.txt", 20))
        directory.add(File("c.txt", 30))

        assert directory.get_name() == "docs"
        assert directory.get_size() == 60

    def test_nested_directories_work_correctly(self):
        root = Directory("root")
        sub = Directory("sub")
        sub.add(File("nested.txt", 50))
        root.add(File("root.txt", 200))
        root.add(sub)

        assert root.get_size() == 250
