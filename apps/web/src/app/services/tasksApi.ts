import type { Task, TaskInput } from '@life-ledger/shared-types';
import { apiClient } from './apiClient';

export const tasksApi = {
  list: () => apiClient.get<Task[]>('/tasks').then((r) => r.data),
  create: (input: TaskInput) =>
    apiClient.post<Task>('/tasks', input).then((r) => r.data),
  update: (id: string, input: Partial<TaskInput>) =>
    apiClient.patch<Task>(`/tasks/${id}`, input).then((r) => r.data),
  remove: (id: string) =>
    apiClient.delete<void>(`/tasks/${id}`).then(() => undefined),
};
