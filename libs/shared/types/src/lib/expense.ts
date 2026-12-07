export const EXPENSE_CATEGORIES = [
  'food',
  'groceries',
  'travel',
  'shopping',
  'health',
  'bills',
  'fun',
  'other',
] as const;
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export const PAYMENT_METHODS = ['UPI', 'Card', 'Cash', 'Net banking'] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export interface Expense {
  id: string;
  title: string;
  /** Rupees, up to 2 decimals. */
  amount: number;
  category: ExpenseCategory;
  method: PaymentMethod;
  /** Calendar date the money was spent, 'YYYY-MM-DD'. */
  spentOn: string;
  note: string;
  createdAt: string;
  updatedAt: string;
}

export type ExpenseInput = Pick<
  Expense,
  'title' | 'amount' | 'category' | 'method' | 'spentOn'
> & {
  note?: string;
};

export const EXPENSE_TITLE_MAX = 80;
export const EXPENSE_NOTE_MAX = 500;
export const EXPENSE_AMOUNT_MAX = 10_000_000;

/** 'YYYY-MM' month key, e.g. '2026-11'. */
export const MONTH_KEY_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
