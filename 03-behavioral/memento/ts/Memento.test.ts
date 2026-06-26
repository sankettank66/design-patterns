import { Editor, History } from './Memento';

describe('Memento pattern', () => {
  it('saves state creating a snapshot', () => {
    const editor = new Editor();
    const history = new History();

    editor.type('Hello, ');
    history.push(editor.save());

    editor.type('world!');
    history.push(editor.save());

    expect(history.pop()?.getState()).toBe('Hello, world!');
    expect(history.pop()?.getState()).toBe('Hello, ');
  });

  it('restores state rolling back content', () => {
    const editor = new Editor();
    const history = new History();

    editor.type('First draft');
    history.push(editor.save());

    editor.type(' - revised');
    editor.restore(history.pop()!);

    expect(editor.getContent()).toBe('First draft');
  });

  it('supports multiple undo operations', () => {
    const editor = new Editor();
    const history = new History();

    editor.type('a');
    history.push(editor.save());

    editor.type('b');
    history.push(editor.save());

    editor.type('c');

    expect(editor.getContent()).toBe('abc');

    editor.restore(history.pop()!);
    expect(editor.getContent()).toBe('ab');

    editor.restore(history.pop()!);
    expect(editor.getContent()).toBe('a');
  });
});
