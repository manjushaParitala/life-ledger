import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ExpenseInput } from '@life-ledger/shared-types';
import { expensesApi } from '../services/expensesApi';

export const EXPENSES_QUERY_KEY = ['expenses'] as const;

/** One month of expenses ('YYYY-MM'), plus add / edit / delete. */
export function useExpenses(month: string) {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: [...EXPENSES_QUERY_KEY, month],
    queryFn: () => expensesApi.list(month),
  });

  // An edit can move an expense to another month, so refresh every cached month.
  const refreshAll = () =>
    queryClient.invalidateQueries({ queryKey: EXPENSES_QUERY_KEY });

  const create = useMutation({
    mutationFn: expensesApi.create,
    onSuccess: refreshAll,
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<ExpenseInput> }) =>
      expensesApi.update(id, input),
    onSuccess: refreshAll,
  });
  const remove = useMutation({
    mutationFn: expensesApi.remove,
    onSuccess: refreshAll,
  });

  return {
    expenses: query.data ?? [],
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
    create: (input: ExpenseInput) => create.mutateAsync(input),
    update: (id: string, input: Partial<ExpenseInput>) =>
      update.mutateAsync({ id, input }),
    remove: (id: string) => remove.mutateAsync(id),
  };
}
