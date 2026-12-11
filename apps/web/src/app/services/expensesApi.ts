import type { Expense, ExpenseInput } from '@life-ledger/shared-types';
import { apiClient } from './apiClient';

export const expensesApi = {
  /** month: 'YYYY-MM'; leave out for every expense. */
  list: (month?: string) =>
    apiClient
      .get<Expense[]>('/expenses', { params: { month } })
      .then((r) => r.data),
  create: (input: ExpenseInput) =>
    apiClient.post<Expense>('/expenses', input).then((r) => r.data),
  update: (id: string, input: Partial<ExpenseInput>) =>
    apiClient.patch<Expense>(`/expenses/${id}`, input).then((r) => r.data),
  remove: (id: string) =>
    apiClient.delete<void>(`/expenses/${id}`).then(() => undefined),
};
