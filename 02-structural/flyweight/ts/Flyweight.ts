class Character {
  constructor(
    private char: string,
    private font: string,
    private size: number
  ) {}

  render(x: number, y: number): string {
    return `Char '${this.char}' at (${x},${y}) [font=${this.font}, size=${this.size}]`;
  }

  getChar(): string { return this.char; }
  getFont(): string { return this.font; }
  getSize(): number { return this.size; }
}

class CharacterFactory {
  private pool: Map<string, Character> = new Map();

  getCharacter(char: string, font: string, size: number): Character {
    const key = `${char}_${font}_${size}`;
    if (!this.pool.has(key)) {
      this.pool.set(key, new Character(char, font, size));
    }
    return this.pool.get(key)!;
  }

  get poolSize(): number {
    return this.pool.size;
  }
}

class TextRenderer {
  private factory: CharacterFactory = new CharacterFactory();

  render(text: string, font: string, size: number): string[] {
    const lines: string[] = [];
    let x = 0;
    let y = 0;
    for (const ch of text) {
      if (ch === '\n') {
        x = 0;
        y++;
        continue;
      }
      const c = this.factory.getCharacter(ch, font, size);
      lines.push(c.render(x, y));
      x++;
    }
    return lines;
  }

  get factoryInstance(): CharacterFactory {
    return this.factory;
  }
}

export { Character, CharacterFactory, TextRenderer };
