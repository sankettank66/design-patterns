interface EmailSender {
  send(to: string, subject: string, body: string): string;
}

class SmtpEmailSender implements EmailSender {
  send(to: string, subject: string, body: string): string {
    return `[SMTP] Email sent to ${to}: ${subject}`;
  }
}

class SendGridEmailSender implements EmailSender {
  send(to: string, subject: string, body: string): string {
    return `[SendGrid] Email sent to ${to}: ${subject}`;
  }
}

class NotificationService {
  constructor(private emailSender: EmailSender) {}

  sendNotification(to: string, message: string): string {
    return this.emailSender.send(to, "Notification", message);
  }
}

class DIContainer {
  private registry = new Map<string, () => unknown>();

  register<T>(key: string, factory: () => T): void {
    this.registry.set(key, factory);
  }

  resolve<T>(key: string): T {
    const factory = this.registry.get(key);
    if (!factory) {
      throw new Error(`No factory registered for ${key}`);
    }
    return factory() as T;
  }
}

export { EmailSender, SmtpEmailSender, SendGridEmailSender, NotificationService, DIContainer };
