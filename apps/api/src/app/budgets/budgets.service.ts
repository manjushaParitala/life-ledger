import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import {
  BUDGET_HISTORY_MONTHS,
  type BudgetInput,
  type BudgetMonthSummary,
  type MonthlyBudget,
} from '@life-ledger/shared-types';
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

  /**
   * Budget vs spending for every month with expenses (newest first, capped),
   * plus `current` so this month shows even before the first expense.
   */
  async history(current: string): Promise<BudgetMonthSummary[]> {
    const spentRows: { month: string; spent: number }[] =
      await this.budgets.manager.query(
        `SELECT to_char("spentOn", 'YYYY-MM') AS month,
                SUM(amount)::float8 AS spent
           FROM expenses
          WHERE to_char("spentOn", 'YYYY-MM') <= $1
          GROUP BY 1
          ORDER BY 1 DESC
          LIMIT $2`,
        [current, BUDGET_HISTORY_MONTHS],
      );
    const spent = new Map(spentRows.map((r) => [r.month, Number(r.spent)]));
    if (!spent.has(current)) spent.set(current, 0);
    const months = [...spent.keys()]
      .sort()
      .reverse()
      .slice(0, BUDGET_HISTORY_MONTHS);

    const [own, fallback] = await Promise.all([
      this.budgets.findBy({ month: In(months) }),
      this.defaults.findOneBy({ id: DEFAULT_ID }),
    ]);
    const ownByMonth = new Map(own.map((b) => [b.month, b.amount]));

    return months.map((month) => {
      const budget = ownByMonth.get(month) ?? fallback?.amount ?? null;
      const s = spent.get(month) ?? 0;
      return {
        month,
        budget,
        spent: s,
        saved: budget === null ? null : Math.round((budget - s) * 100) / 100,
      };
    });
  }
}
