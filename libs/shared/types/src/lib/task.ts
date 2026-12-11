export const TASK_PRIORITIES = ['high', 'medium', 'low'] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export const TASK_LISTS = ['Home', 'Work', 'Errands', 'Family'] as const;
export type TaskList = (typeof TASK_LISTS)[number];

export interface Task {
  id: string;
  title: string;
  /** Calendar date 'YYYY-MM-DD', or null for "someday". */
  dueOn: string | null;
  priority: TaskPriority;
  list: TaskList;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}

export type TaskInput = Pick<Task, 'title' | 'priority' | 'list'> & {
  dueOn?: string | null;
  done?: boolean;
};

export const TASK_TITLE_MAX = 120;
