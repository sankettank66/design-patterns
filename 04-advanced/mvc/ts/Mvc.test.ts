import { TodoModel, TodoView, TodoController } from "./Mvc";

describe("MVC Todo", () => {
  let model: TodoModel;
  let view: TodoView;
  let controller: TodoController;

  beforeEach(() => {
    model = new TodoModel();
    view = new TodoView();
    controller = new TodoController(model, view);
  });

  test("addTodo creates a todo and returns rendered string", () => {
    const output = controller.addTodo("Test task");
    expect(output).toContain("Test task");
    expect(output).toMatch(/\[ \]/);
  });

  test("toggleTodo changes completion status", () => {
    controller.addTodo("Toggle me");
    const toggled = controller.toggleTodo(1);
    expect(toggled).toMatch(/\[x\]/);
    const toggledAgain = controller.toggleTodo(1);
    expect(toggledAgain).toMatch(/\[ \]/);
  });

  test("view renders todos correctly", () => {
    controller.addTodo("First");
    controller.addTodo("Second");
    controller.toggleTodo(1);
    const output = controller.getTodos();
    expect(output).toContain("[x] 1: First");
    expect(output).toContain("[ ] 2: Second");
  });

  test("deleteTodo removes a todo", () => {
    controller.addTodo("To delete");
    expect(controller.deleteTodo(1)).toBe(true);
    expect(controller.deleteTodo(99)).toBe(false);
    const output = controller.getTodos();
    expect(output).toBe("No todos.");
  });

  test("view renders empty state", () => {
    expect(view.renderTodos([])).toBe("No todos.");
  });
});
