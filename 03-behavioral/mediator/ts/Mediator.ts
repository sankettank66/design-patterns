interface Mediator {
  sendMessage(message: string, sender: User): void;
}

class ChatRoom implements Mediator {
  private users: User[] = [];

  addUser(user: User): void {
    this.users.push(user);
  }

  sendMessage(message: string, sender: User): void {
    for (const user of this.users) {
      if (user !== sender) {
        user.receive(message, sender.getName());
      }
    }
  }
}

class User {
  private name: string;
  private mediator: Mediator;

  constructor(name: string, mediator: Mediator) {
    this.name = name;
    this.mediator = mediator;
  }

  getName(): string {
    return this.name;
  }

  send(message: string): void {
    this.mediator.sendMessage(message, this);
  }

  receive(message: string, senderName: string): void {
    console.log(`${this.name} received from ${senderName}: ${message}`);
  }
}

export { Mediator, ChatRoom, User };
