import { ChatRoom, User } from './Mediator';

describe('Mediator Pattern', () => {
  it('should broadcast messages to all other users', () => {
    const chatRoom = new ChatRoom();
    const alice = new User('Alice', chatRoom);
    const bob = new User('Bob', chatRoom);
    const charlie = new User('Charlie', chatRoom);

    chatRoom.addUser(alice);
    chatRoom.addUser(bob);
    chatRoom.addUser(charlie);

    const consoleSpy = jest.spyOn(console, 'log');
    alice.send('Hello everyone!');

    expect(consoleSpy).toHaveBeenCalledTimes(2);
    expect(consoleSpy).toHaveBeenCalledWith('Bob received from Alice: Hello everyone!');
    expect(consoleSpy).toHaveBeenCalledWith('Charlie received from Alice: Hello everyone!');

    consoleSpy.mockRestore();
  });

  it('should not send message to the sender', () => {
    const chatRoom = new ChatRoom();
    const alice = new User('Alice', chatRoom);
    const bob = new User('Bob', chatRoom);

    chatRoom.addUser(alice);
    chatRoom.addUser(bob);

    const consoleSpy = jest.spyOn(console, 'log');
    bob.send('Hi Alice!');

    expect(consoleSpy).toHaveBeenCalledTimes(1);
    expect(consoleSpy).toHaveBeenCalledWith('Alice received from Bob: Hi Alice!');

    consoleSpy.mockRestore();
  });
});
