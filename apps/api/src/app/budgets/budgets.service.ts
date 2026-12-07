import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { BudgetInput, MonthlyBudget } from '@life-ledger/shared-types';
import { BudgetEntity } from './budget.entity';
import { BudgetDefaultEntity } from './budget-default.entity';

const DEFAULT_ID = 1;

@Injectable()
export class BudgetsService {
  constructor(
    @InjectRepository(BudgetEntity)
    private readonly budgets: Repository<BudgetEntity>,
    @InjectRepository(BudgetDefaultEntity)
    private readonly defaults: Repository<BudgetDefaultEntity>,
  ) {}

  /** The month's own budget if it has one, otherwise the default. */
  async get(month: string): Promise<MonthlyBudget> {
    const [own, fallback] = await Promise.all([
      this.budgets.findOneBy({ month }),
      this.defaults.findOneBy({ id: DEFAULT_ID }),
    ]);
    const defaultAmount = fallback?.amount ?? null;
    if (own) {
      return { month, amount: own.amount, source: 'month', defaultAmount };
    }
    return {
      month,
      amount: defaultAmount,
      source: defaultAmount === null ? null : 'default',
      defaultAmount,
    };
  }

  async set(month: string, input: BudgetInput): Promise<MonthlyBudget> {
    if (input.makeDefault) {
      await this.defaults.upsert({ id: DEFAULT_ID, amount: input.amount }, [
        'id',
      ]);
      // This month now follows the default too.
      await this.budgets.delete({ month });
    } else {
      await this.budgets.upsert({ month, amount: input.amount }, ['month']);
    }
    return this.get(month);
  }
}
