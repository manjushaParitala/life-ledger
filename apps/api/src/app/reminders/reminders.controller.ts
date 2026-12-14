import {
  Controller,
  Get,
  Header,
  NotFoundException,
  Post,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiExcludeController } from '@nestjs/swagger';
import { dayOffset } from '../common/dev-seed';
import { RemindersService } from './reminders.service';

/** Dev-only helpers: see the template and fire the job without waiting for 8am. */
@ApiExcludeController()
@Controller('reminders')
export class RemindersController {
  constructor(
    private readonly reminders: RemindersService,
    private readonly config: ConfigService,
  ) {}

  @Get('preview')
  @Header('Content-Type', 'text/html; charset=utf-8')
  preview(): string {
    this.devOnly();
    return this.reminders.render({
      title: 'Call plumber about kitchen tap',
      list: 'Home',
      priority: 'medium',
      dueOn: dayOffset(1),
    }).html;
  }

  @Post('run')
  async run(): Promise<{ sent: number }> {
    this.devOnly();
    return { sent: await this.reminders.sendDueTomorrow() };
  }

  private devOnly() {
    if (this.config.get('NODE_ENV') === 'production') {
      throw new NotFoundException();
    }
  }
}
