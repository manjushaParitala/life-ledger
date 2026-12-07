import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BudgetEntity } from './budget.entity';
import { BudgetDefaultEntity } from './budget-default.entity';
import { BudgetsController } from './budgets.controller';
import { BudgetsService } from './budgets.service';

@Module({
  imports: [TypeOrmModule.forFeature([BudgetEntity, BudgetDefaultEntity])],
  controllers: [BudgetsController],
  providers: [BudgetsService],
})
export class BudgetsModule {}
