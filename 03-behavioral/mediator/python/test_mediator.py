from mediator import ChatRoom, User


def test_broadcasts_message_to_all_other_users(capsys):
    chat_room = ChatRoom()
    alice = User("Alice", chat_room)
    bob = User("Bob", chat_room)
    charlie = User("Charlie", chat_room)

    chat_room.add_user(alice)
    chat_room.add_user(bob)
    chat_room.add_user(charlie)

    alice.send("Hello everyone!")
    captured = capsys.readouterr()

    assert "Bob received from Alice: Hello everyone!" in captured.out
    assert "Charlie received from Alice: Hello everyone!" in captured.out
    assert "Alice received from" not in captured.out


def test_does_not_send_message_to_sender(capsys):
    chat_room = ChatRoom()
    alice = User("Alice", chat_room)
    bob = User("Bob", chat_room)

    chat_room.add_user(alice)
    chat_room.add_user(bob)

    bob.send("Hi Alice!")
    captured = capsys.readouterr()

    assert "Alice received from Bob: Hi Alice!" in captured.out
    assert "Bob received from" not in captured.out
