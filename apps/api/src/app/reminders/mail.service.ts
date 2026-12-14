import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, type Transporter } from 'nodemailer';
import type { RenderedMail } from './task-reminder.template';

/** Thin wrapper over SMTP. Dev defaults hit Mailpit, so nothing leaves the machine. */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transport: Transporter;
  private readonly from: string;

  constructor(config: ConfigService) {
    const user = config.get<string>('SMTP_USER');
    this.transport = createTransport({
      host: config.get('SMTP_HOST', 'localhost'),
      port: Number(config.get('SMTP_PORT', 1025)),
      auth: user ? { user, pass: config.get<string>('SMTP_PASS') } : undefined,
    });
    this.from = config.get(
      'MAIL_FROM',
      'LifeLedger <reminders@lifeledger.local>',
    );
  }

  async send(to: string, mail: RenderedMail): Promise<void> {
    await this.transport.sendMail({ from: this.from, to, ...mail });
    this.logger.log(`Sent "${mail.subject}" to ${to}`);
  }
}
