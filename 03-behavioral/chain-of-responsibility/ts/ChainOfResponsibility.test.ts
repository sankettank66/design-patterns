import { describe, it, expect } from '@jest/globals';
import {
  InfoHandler,
  WarningHandler,
  ErrorHandler,
} from './ChainOfResponsibility';

const infoHandler = new InfoHandler();
const warningHandler = new WarningHandler();
const errorHandler = new ErrorHandler();

infoHandler.setNext(warningHandler).setNext(errorHandler);

describe('Chain of Responsibility', () => {
  it('InfoHandler handles INFO requests', () => {
    expect(infoHandler.handle('INFO')).toBe('InfoHandler: Handling INFO request');
  });

  it('WarningHandler handles WARNING requests', () => {
    expect(infoHandler.handle('WARNING')).toBe('WarningHandler: Handling WARNING request');
  });

  it('ErrorHandler handles ERROR requests', () => {
    expect(infoHandler.handle('ERROR')).toBe('ErrorHandler: Handling ERROR request');
  });

  it('returns null for unhandled requests', () => {
    expect(infoHandler.handle('DEBUG')).toBeNull();
  });

  it('chain passes correctly through all handlers', () => {
    expect(infoHandler.handle('INFO')).toBe('InfoHandler: Handling INFO request');
    expect(infoHandler.handle('WARNING')).toBe('WarningHandler: Handling WARNING request');
    expect(infoHandler.handle('ERROR')).toBe('ErrorHandler: Handling ERROR request');
  });
});
