import { EmailSender, SmtpEmailSender, SendGridEmailSender, NotificationService } from "./DependencyInjection";

describe("DependencyInjection", () => {
  test("NotificationService uses SmtpEmailSender", () => {
    const sender = new SmtpEmailSender();
    const service = new NotificationService(sender);
    const result = service.sendNotification("alice@example.com", "Hello!");
    expect(result).toBe("[SMTP] Email sent to alice@example.com: Notification");
  });

  test("NotificationService uses SendGridEmailSender", () => {
    const sender = new SendGridEmailSender();
    const service = new NotificationService(sender);
    const result = service.sendNotification("bob@example.com", "Hi there!");
    expect(result).toBe("[SendGrid] Email sent to bob@example.com: Notification");
  });

  test("different senders produce different results", () => {
    const smtp = new SmtpEmailSender();
    const sendgrid = new SendGridEmailSender();
    const smtpService = new NotificationService(smtp);
    const sendgridService = new NotificationService(sendgrid);

    expect(smtpService.sendNotification("user@test.com", "Msg")).not.toBe(
      sendgridService.sendNotification("user@test.com", "Msg")
    );
  });
});
