/** Where a month's budget comes from: its own amount, or the default. */
export type BudgetSource = 'month' | 'default';

/** Spending budget for one month. */
export interface MonthlyBudget {
  /** 'YYYY-MM' that was asked for. */
  month: string;
  /** null = no budget for this month and no default. */
  amount: number | null;
  source: BudgetSource | null;
  /** The default budget, if one is set. */
  defaultAmount: number | null;
}

export interface BudgetInput {
  amount: number;
  /** true = save as the default for every month (and drop this month's own amount). */
  makeDefault?: boolean;
}

export const BUDGET_AMOUNT_MAX = 100_000_000;

/** One month in the savings history. */
export interface BudgetMonthSummary {
  /** 'YYYY-MM' */
  month: string;
  /** null = no budget for that month. */
  budget: number | null;
  spent: number;
  /** budget - spent; negative = overspent. null when there's no budget. */
  saved: number | null;
}

/** How far back the savings history goes. */
export const BUDGET_HISTORY_MONTHS = 24;
