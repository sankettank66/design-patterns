import { describe, it, expect } from '@jest/globals';
import { Eagle, Penguin, EagleComposed, PenguinComposed, SwimMovement } from './CompositionVsInheritance';

describe('Inheritance approach', () => {
    it('Eagle can fly', () => {
        const eagle = new Eagle('Eagle');
        expect(eagle.fly()).toBe('Eagle is flying');
    });

    it('Penguin incorrectly inherits fly()', () => {
        const penguin = new Penguin('Penguin');
        expect(penguin.fly()).toBe('Penguin is flying');
    });
});

describe('Composition approach', () => {
    it('EagleComposed can fly', () => {
        const eagle = new EagleComposed('Eagle');
        expect(eagle.move()).toBe('Eagle is flying');
    });

    it('PenguinComposed swims instead of flying', () => {
        const penguin = new PenguinComposed('Penguin');
        expect(penguin.move()).toBe('Penguin is swimming');
    });

    it('PenguinComposed can change behavior at runtime', () => {
        const penguin = new PenguinComposed('Penguin');
        penguin.setMovement(new SwimMovement());
        expect(penguin.move()).toBe('Penguin is swimming');
    });
});
