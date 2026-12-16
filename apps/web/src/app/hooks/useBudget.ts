import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { BudgetInput } from '@life-ledger/shared-types';
import { budgetsApi } from '../services/budgetsApi';

export const BUDGET_QUERY_KEY = ['budget'] as const;

/** Budget for one month ('YYYY-MM'). Changing the default affects every month, so a save refreshes them all. */
export function useBudget(month: string) {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: [...BUDGET_QUERY_KEY, month],
    queryFn: () => budgetsApi.get(month),
  });
  const save = useMutation({
    mutationFn: (input: BudgetInput) => budgetsApi.set(month, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: BUDGET_QUERY_KEY }),
  });

  return {
    budget: query.data?.amount ?? null,
    source: query.data?.source ?? null,
    defaultAmount: query.data?.defaultAmount ?? null,
    save: (input: BudgetInput) => save.mutateAsync(input),
  };
}

/** Saved / overspent per month. Refetches each time it's shown, so it never lags new expenses. */
export function useBudgetHistory(current: string) {
  return useQuery({
    queryKey: [...BUDGET_QUERY_KEY, 'history', current],
    queryFn: () => budgetsApi.history(current),
    refetchOnMount: 'always',
  });
}
