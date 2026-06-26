import { User, InMemoryUserRepository, UserService } from "./Repository";

const repo = new InMemoryUserRepository();
const service = new UserService(repo);

beforeEach(() => {
  repo.save({ id: "1", name: "Alice", email: "alice@example.com" });
  repo.save({ id: "2", name: "Bob", email: "bob@example.com" });
});

afterEach(() => {
  repo.delete("1");
  repo.delete("2");
});

test("save and findById work", () => {
  const user = service.getUser("1");
  expect(user).toEqual({ id: "1", name: "Alice", email: "alice@example.com" });
});

test("findAll returns all users", () => {
  const users = service.getAllUsers();
  expect(users).toHaveLength(2);
});

test("delete removes user", () => {
  service.removeUser("1");
  expect(service.getUser("1")).toBeNull();
  expect(service.getAllUsers()).toHaveLength(1);
});
