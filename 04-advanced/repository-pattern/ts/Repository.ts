interface User {
  id: string;
  name: string;
  email: string;
}

interface Repository<T> {
  findById(id: string): T | null;
  findAll(): T[];
  save(entity: T): void;
  delete(id: string): void;
}

class InMemoryUserRepository implements Repository<User> {
  private users: Map<string, User> = new Map();

  findById(id: string): User | null {
    return this.users.get(id) ?? null;
  }

  findAll(): User[] {
    return Array.from(this.users.values());
  }

  save(entity: User): void {
    this.users.set(entity.id, entity);
  }

  delete(id: string): void {
    this.users.delete(id);
  }
}

class UserService {
  constructor(private repository: Repository<User>) {}

  getUser(id: string): User | null {
    return this.repository.findById(id);
  }

  getAllUsers(): User[] {
    return this.repository.findAll();
  }

  createUser(id: string, name: string, email: string): void {
    this.repository.save({ id, name, email });
  }

  removeUser(id: string): void {
    this.repository.delete(id);
  }
}

export { User, Repository, InMemoryUserRepository, UserService };
