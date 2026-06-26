import { TextEditor, BoldCommand, ItalicCommand, Button, CommandHistory } from './Command';

describe('Command Pattern', () => {
  let editor: TextEditor;

  beforeEach(() => {
    editor = new TextEditor();
    (editor as any).content = 'Hello';
  });

  test('BoldCommand formats text bold', () => {
    const boldCmd = new BoldCommand(editor);
    boldCmd.execute();
    expect(editor.getContent()).toBe('**Hello**');
  });

  test('ItalicCommand formats text italic', () => {
    const italicCmd = new ItalicCommand(editor);
    italicCmd.execute();
    expect(editor.getContent()).toBe('*Hello*');
  });

  test('BoldCommand undo restores previous content', () => {
    const boldCmd = new BoldCommand(editor);
    boldCmd.execute();
    expect(editor.getContent()).toBe('**Hello**');
    boldCmd.undo();
    expect(editor.getContent()).toBe('Hello');
  });

  test('ItalicCommand undo restores previous content', () => {
    const italicCmd = new ItalicCommand(editor);
    italicCmd.execute();
    expect(editor.getContent()).toBe('*Hello*');
    italicCmd.undo();
    expect(editor.getContent()).toBe('Hello');
  });

  test('Button invoker executes command', () => {
    const button = new Button();
    const boldCmd = new BoldCommand(editor);
    button.setCommand(boldCmd);
    button.press();
    expect(editor.getContent()).toBe('**Hello**');
  });

  test('CommandHistory supports undo stack', () => {
    const history = new CommandHistory();
    const boldCmd = new BoldCommand(editor);
    const italicCmd = new ItalicCommand(editor);

    boldCmd.execute();
    history.push(boldCmd);

    italicCmd.execute();
    history.push(italicCmd);

    expect(editor.getContent()).toBe('***Hello***');

    const lastCmd = history.pop();
    lastCmd?.undo();
    expect(editor.getContent()).toBe('**Hello**');

    const firstCmd = history.pop();
    firstCmd?.undo();
    expect(editor.getContent()).toBe('Hello');
  });
});
