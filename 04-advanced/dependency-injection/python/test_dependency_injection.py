import pytest
from dependency_injection import (
    SmtpEmailSender,
    SendGridEmailSender,
    NotificationService,
)


class TestDependencyInjection:
    def test_notification_uses_smtp_sender(self):
        sender = SmtpEmailSender()
        service = NotificationService(sender)
        result = service.send_notification("alice@example.com", "Hello!")
        assert result == "[SMTP] Email sent to alice@example.com: Notification"

    def test_notification_uses_sendgrid_sender(self):
        sender = SendGridEmailSender()
        service = NotificationService(sender)
        result = service.send_notification("bob@example.com", "Hi there!")
        assert result == "[SendGrid] Email sent to bob@example.com: Notification"

    def test_different_senders_produce_different_results(self):
        smtp = SmtpEmailSender()
        sendgrid = SendGridEmailSender()
        smtp_service = NotificationService(smtp)
        sendgrid_service = NotificationService(sendgrid)

        assert smtp_service.send_notification("user@test.com", "Msg") != sendgrid_service.send_notification(
            "user@test.com", "Msg"
        )
