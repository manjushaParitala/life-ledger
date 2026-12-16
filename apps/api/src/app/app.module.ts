import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './health/health.module';
import { NotesModule } from './notes/notes.module';
import { ExpensesModule } from './expenses/expenses.module';
import { BudgetsModule } from './budgets/budgets.module';
import { TasksModule } from './tasks/tasks.module';
import { RemindersModule } from './reminders/reminders.module';
import { VoiceModule } from './voice/voice.module';
import { SettingsModule } from './settings/settings.module';
import { ENV_FILES, validateEnv } from './config/env';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ENV_FILES,
      validate: validateEnv,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST', 'localhost'),
        port: Number(config.get('DB_PORT', 5433)),
        username: config.get('DB_USER'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        // Dev convenience only; switch to migrations before the first real deploy.
        synchronize: config.get('NODE_ENV') !== 'production',
      }),
    }),
    HealthModule,
    NotesModule,
    ExpensesModule,
    BudgetsModule,
    TasksModule,
    ScheduleModule.forRoot(),
    RemindersModule,
    VoiceModule,
    SettingsModule,
  ],
})
export class AppModule {}
