interface Command {
  execute(): void;
  undo(): void;
}

class TextEditor {
  private content: string = '';
  private history: string[] = [];

  getContent(): string {
    return this.content;
  }

  bold(): void {
    this.history.push(this.content);
    this.content = `**${this.content}**`;
  }

  italic(): void {
    this.history.push(this.content);
    this.content = `*${this.content}*`;
  }

  restore(): void {
    if (this.history.length > 0) {
      this.content = this.history.pop()!;
    }
  }
}

class BoldCommand implements Command {
  constructor(private editor: TextEditor) {}

  execute(): void {
    this.editor.bold();
  }

  undo(): void {
    this.editor.restore();
  }
}

class ItalicCommand implements Command {
  constructor(private editor: TextEditor) {}

  execute(): void {
    this.editor.italic();
  }

  undo(): void {
    this.editor.restore();
  }
}

class Button {
  private command?: Command;

  setCommand(command: Command): void {
    this.command = command;
  }

  press(): void {
    this.command?.execute();
  }
}

class CommandHistory {
  private history: Command[] = [];

  push(command: Command): void {
    this.history.push(command);
  }

  pop(): Command | undefined {
    return this.history.pop();
  }

  isEmpty(): boolean {
    return this.history.length === 0;
  }
}

export { Command, TextEditor, BoldCommand, ItalicCommand, Button, CommandHistory };
