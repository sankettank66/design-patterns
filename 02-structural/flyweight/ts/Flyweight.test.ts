import { CharacterFactory } from './Flyweight';

describe('CharacterFactory', () => {
  it('returns same instance for same char/font/size', () => {
    const factory = new CharacterFactory();
    const a1 = factory.getCharacter('a', 'Arial', 12);
    const a2 = factory.getCharacter('a', 'Arial', 12);
    expect(a1).toBe(a2);
    expect(factory.poolSize).toBe(1);
  });

  it('returns different instances for different chars', () => {
    const factory = new CharacterFactory();
    const a = factory.getCharacter('a', 'Arial', 12);
    const b = factory.getCharacter('b', 'Arial', 12);
    expect(a).not.toBe(b);
    expect(factory.poolSize).toBe(2);
  });

  it('returns different instances for different fonts', () => {
    const factory = new CharacterFactory();
    const a1 = factory.getCharacter('a', 'Arial', 12);
    const a2 = factory.getCharacter('a', 'Times', 12);
    expect(a1).not.toBe(a2);
    expect(factory.poolSize).toBe(2);
  });

  it('returns different instances for different sizes', () => {
    const factory = new CharacterFactory();
    const a1 = factory.getCharacter('a', 'Arial', 12);
    const a2 = factory.getCharacter('a', 'Arial', 14);
    expect(a1).not.toBe(a2);
    expect(factory.poolSize).toBe(2);
  });
});
