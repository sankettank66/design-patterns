import { File, Directory } from "./Composite";

describe("Composite Pattern", () => {
  test("File returns correct name and size", () => {
    const file = new File("readme.txt", 100);
    expect(file.getName()).toBe("readme.txt");
    expect(file.getSize()).toBe(100);
  });

  test("Directory can contain files and return summed size", () => {
    const dir = new Directory("docs");
    dir.add(new File("a.txt", 10));
    dir.add(new File("b.txt", 20));
    dir.add(new File("c.txt", 30));

    expect(dir.getName()).toBe("docs");
    expect(dir.getSize()).toBe(60);
  });

  test("Nested directories work correctly", () => {
    const root = new Directory("root");
    const sub = new Directory("sub");
    sub.add(new File("nested.txt", 50));
    root.add(new File("root.txt", 200));
    root.add(sub);

    expect(root.getSize()).toBe(250);
  });
});
