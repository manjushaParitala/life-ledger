import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { dayOffset } from '../common/dev-seed';
import { TaskEntity } from '../tasks/task.entity';
import { MailService } from './mail.service';
import { renderTaskReminder } from './task-reminder.template';

@Injectable()
export class RemindersService implements OnApplicationBootstrap {
  private readonly logger = new Logger(RemindersService.name);

  constructor(
    @InjectRepository(TaskEntity)
    private readonly tasks: Repository<TaskEntity>,
    private readonly mail: MailService,
    private readonly config: ConfigService,
  ) {}

  /** Catch up on a run missed while the API was down; dedupe makes this safe. */
  onApplicationBootstrap() {
    void this.sendDueTomorrow();
  }

  @Cron('0 8 * * *')
  async sendDueTomorrow(): Promise<number> {
    const tomorrow = dayOffset(1);
    const due = await this.tasks
      .createQueryBuilder('t')
      .where('t.done = false AND t.dueOn = :tomorrow', { tomorrow })
      .andWhere('(t.reminderSentFor IS NULL OR t.reminderSentFor <> t.dueOn)')
      .getMany();

    let sent = 0;
    for (const task of due) {
      try {
        await this.mail.send(this.recipient(), this.render(task));
        // Mark only after a successful send, so a failure retries next run.
        await this.tasks.update(task.id, { reminderSentFor: task.dueOn });
        sent++;
      } catch (err) {
        this.logger.warn(
          `Reminder for task ${task.id} failed: ${(err as Error).message}`,
        );
      }
    }
    if (due.length) this.logger.log(`Reminders: ${sent}/${due.length} sent`);
    return sent;
  }

  render(task: Pick<TaskEntity, 'title' | 'list' | 'priority' | 'dueOn'>) {
    return renderTaskReminder({
      title: task.title,
      list: task.list,
      priority: task.priority,
      dueOn: task.dueOn ?? dayOffset(1),
      appUrl: this.config.get('WEB_URL', 'http://localhost:4200'),
    });
  }

  private recipient(): string {
    return this.config.get('REMINDER_EMAIL_TO', 'me@lifeledger.local');
  }
}
