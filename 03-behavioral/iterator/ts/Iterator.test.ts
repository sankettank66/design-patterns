import { WordCollection } from './Iterator'

describe('Iterator', () => {
  it('traverses all elements', () => {
    const collection = new WordCollection()
    collection.add('hello')
    collection.add('world')
    collection.add('foo')

    const iterator = collection.createIterator()
    const result: string[] = []
    while (iterator.hasNext()) {
      result.push(iterator.next()!)
    }

    expect(result).toEqual(['hello', 'world', 'foo'])
  })

  it('returns false for hasNext when exhausted', () => {
    const collection = new WordCollection()
    collection.add('only')

    const iterator = collection.createIterator()
    expect(iterator.hasNext()).toBe(true)
    iterator.next()
    expect(iterator.hasNext()).toBe(false)
  })

  it('supports multiple independent traversals', () => {
    const collection = new WordCollection()
    collection.add('a')
    collection.add('b')
    collection.add('c')

    const it1 = collection.createIterator()
    const it2 = collection.createIterator()

    expect(it1.next()).toBe('a')
    expect(it1.next()).toBe('b')
    expect(it2.next()).toBe('a')
    expect(it1.next()).toBe('c')
    expect(it2.next()).toBe('b')
    expect(it2.next()).toBe('c')
  })
})
