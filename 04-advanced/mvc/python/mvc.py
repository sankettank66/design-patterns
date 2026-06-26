from dataclasses import dataclass, field


@dataclass
class Todo:
    id: int
    title: str
    completed: bool = False


class TodoModel:
    def __init__(self) -> None:
        self._todos: list[Todo] = []
        self._next_id = 1

    def add(self, title: str) -> Todo:
        todo = Todo(self._next_id, title)
        self._next_id += 1
        self._todos.append(todo)
        return todo

    def toggle(self, id: int) -> Todo | None:
        for todo in self._todos:
            if todo.id == id:
                todo.completed = not todo.completed
                return todo
        return None

    def delete(self, id: int) -> bool:
        for i, todo in enumerate(self._todos):
            if todo.id == id:
                del self._todos[i]
                return True
        return False

    def get_all(self) -> list[Todo]:
        return list(self._todos)


class TodoView:
    @staticmethod
    def render_todo(todo: Todo) -> str:
        status = "[x]" if todo.completed else "[ ]"
        return f"{status} {todo.id}: {todo.title}"

    @staticmethod
    def render_todos(todos: list[Todo]) -> str:
        if not todos:
            return "No todos."
        return "\n".join(TodoView.render_todo(t) for t in todos)


class TodoController:
    def __init__(self, model: TodoModel, view: TodoView) -> None:
        self._model = model
        self._view = view

    def add_todo(self, title: str) -> str:
        todo = self._model.add(title)
        return self._view.render_todo(todo)

    def toggle_todo(self, id: int) -> str | None:
        todo = self._model.toggle(id)
        return self._view.render_todo(todo) if todo else None

    def delete_todo(self, id: int) -> bool:
        return self._model.delete(id)

    def get_todos(self) -> str:
        return self._view.render_todos(self._model.get_all())


class TodoApp:
    def __init__(self) -> None:
        model = TodoModel()
        view = TodoView()
        self._controller = TodoController(model, view)

    def run(self) -> None:
        print(self._controller.add_todo("Learn Python"))
        print(self._controller.add_todo("Build MVC pattern"))
        print(self._controller.add_todo("Write tests"))
        print("\nAll todos:")
        print(self._controller.get_todos())
        print("\nToggle first todo:")
        print(self._controller.toggle_todo(1))
        print("\nAll todos:")
        print(self._controller.get_todos())
        print("\nDelete second todo:")
        print("Deleted" if self._controller.delete_todo(2) else "Not found")
        print("\nAll todos:")
        print(self._controller.get_todos())


if __name__ == "__main__":
    TodoApp().run()
