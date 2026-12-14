import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskEntity } from '../tasks/task.entity';
import { MailService } from './mail.service';
import { RemindersController } from './reminders.controller';
import { RemindersService } from './reminders.service';

@Module({
  imports: [TypeOrmModule.forFeature([TaskEntity])],
  controllers: [RemindersController],
  providers: [MailService, RemindersService],
})
export class RemindersModule {}
