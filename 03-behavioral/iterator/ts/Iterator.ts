interface Iterator<T> {
  next(): T | null
  hasNext(): boolean
}

interface Aggregate<T> {
  createIterator(): Iterator<T>
}

class WordCollection implements Aggregate<string> {
  private items: string[] = []

  add(word: string): void {
    this.items.push(word)
  }

  get count(): number {
    return this.items.length
  }

  createIterator(): Iterator<string> {
    return new WordIterator(this)
  }

  getItems(): string[] {
    return this.items
  }
}

class WordIterator implements Iterator<string> {
  private index = 0

  constructor(private collection: WordCollection) {}

  next(): string | null {
    if (this.hasNext()) {
      return this.collection.getItems()[this.index++]
    }
    return null
  }

  hasNext(): boolean {
    return this.index < this.collection.count
  }
}

export { Iterator, Aggregate, WordCollection, WordIterator }
