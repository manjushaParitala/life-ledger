import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Task, TaskInput } from '@life-ledger/shared-types';
import { tasksApi } from '../services/tasksApi';

export const TASKS_QUERY_KEY = ['tasks'] as const;

/** Tasks from the API. Ticking one off updates the list instantly and rolls back on failure. */
export function useTasks() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: TASKS_QUERY_KEY, queryFn: tasksApi.list });
  const refetch = () =>
    queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });

  const create = useMutation({
    mutationFn: tasksApi.create,
    onSuccess: refetch,
  });

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<TaskInput> }) =>
      tasksApi.update(id, input),
    onMutate: async ({ id, input }) => {
      await queryClient.cancelQueries({ queryKey: TASKS_QUERY_KEY });
      const previous = queryClient.getQueryData<Task[]>(TASKS_QUERY_KEY);
      queryClient.setQueryData<Task[]>(TASKS_QUERY_KEY, (tasks = []) =>
        tasks.map((t) => (t.id === id ? { ...t, ...input } : t)),
      );
      return { previous };
    },
    onError: (_e, _v, ctx) =>
      queryClient.setQueryData(TASKS_QUERY_KEY, ctx?.previous),
    onSettled: refetch,
  });

  const remove = useMutation({
    mutationFn: tasksApi.remove,
    onSettled: refetch,
  });

  const tasks = query.data ?? [];
  return {
    tasks,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
    create: (input: TaskInput) => create.mutateAsync(input),
    update: (id: string, input: Partial<TaskInput>) =>
      update.mutateAsync({ id, input }),
    remove: (id: string) => remove.mutate(id),
    toggleDone: (id: string) => {
      const task = tasks.find((t) => t.id === id);
      if (task) update.mutate({ id, input: { done: !task.done } });
    },
  };
}
