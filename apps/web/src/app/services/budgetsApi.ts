import type {
  BudgetInput,
  BudgetMonthSummary,
  MonthlyBudget,
} from '@life-ledger/shared-types';
import { apiClient } from './apiClient';

export const budgetsApi = {
  /** month: 'YYYY-MM' */
  get: (month: string) =>
    apiClient.get<MonthlyBudget>(`/budgets/${month}`).then((r) => r.data),
  /** current: the user's 'YYYY-MM', so the server's clock doesn't decide. */
  history: (current: string) =>
    apiClient
      .get<BudgetMonthSummary[]>('/budgets/history', { params: { current } })
      .then((r) => r.data),
  set: (month: string, input: BudgetInput) =>
    apiClient
      .put<MonthlyBudget>(`/budgets/${month}`, input)
      .then((r) => r.data),
};
