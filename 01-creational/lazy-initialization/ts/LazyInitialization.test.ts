import { LazyLoader, HeavyResource } from './LazyInitialization';

describe('LazyInitialization', () => {
  it('should NOT create resource when LazyLoader is instantiated', () => {
    const loader = new LazyLoader();
    expect(loader.isLoaded()).toBe(false);
  });

  it('should create resource after calling getResource()', () => {
    const loader = new LazyLoader();
    const resource = loader.getResource();
    expect(resource).toBeInstanceOf(HeavyResource);
    expect(loader.isLoaded()).toBe(true);
  });

  it('should return the same instance on subsequent calls', () => {
    const loader = new LazyLoader();
    const first = loader.getResource();
    const second = loader.getResource();
    expect(first).toBe(second);
  });
});
