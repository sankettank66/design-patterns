class Todo {
  constructor(
    public id: number,
    public title: string,
    public completed: boolean = false
  ) {}
}

class TodoModel {
  private todos: Todo[] = [];
  private nextId = 1;

  add(title: string): Todo {
    const todo = new Todo(this.nextId++, title);
    this.todos.push(todo);
    return todo;
  }

  toggle(id: number): Todo | undefined {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
    return todo;
  }

  delete(id: number): boolean {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos.splice(index, 1);
      return true;
    }
    return false;
  }

  getAll(): Todo[] {
    return [...this.todos];
  }
}

class TodoView {
  renderTodo(todo: Todo): string {
    const status = todo.completed ? "[x]" : "[ ]";
    return `${status} ${todo.id}: ${todo.title}`;
  }

  renderTodos(todos: Todo[]): string {
    if (todos.length === 0) return "No todos.";
    return todos.map(t => this.renderTodo(t)).join("\n");
  }
}

class TodoController {
  constructor(
    private model: TodoModel,
    private view: TodoView
  ) {}

  addTodo(title: string): string {
    const todo = this.model.add(title);
    return this.view.renderTodo(todo);
  }

  toggleTodo(id: number): string | null {
    const todo = this.model.toggle(id);
    return todo ? this.view.renderTodo(todo) : null;
  }

  deleteTodo(id: number): boolean {
    return this.model.delete(id);
  }

  getTodos(): string {
    return this.view.renderTodos(this.model.getAll());
  }
}

class TodoApp {
  private controller: TodoController;

  constructor() {
    const model = new TodoModel();
    const view = new TodoView();
    this.controller = new TodoController(model, view);
  }

  run(): void {
    console.log(this.controller.addTodo("Learn TypeScript"));
    console.log(this.controller.addTodo("Build MVC pattern"));
    console.log(this.controller.addTodo("Write tests"));
    console.log("\nAll todos:");
    console.log(this.controller.getTodos());
    console.log("\nToggle first todo:");
    console.log(this.controller.toggleTodo(1));
    console.log("\nAll todos:");
    console.log(this.controller.getTodos());
    console.log("\nDelete second todo:");
    console.log(this.controller.deleteTodo(2) ? "Deleted" : "Not found");
    console.log("\nAll todos:");
    console.log(this.controller.getTodos());
  }
}

export { Todo, TodoModel, TodoView, TodoController, TodoApp };
