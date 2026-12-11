import { useMemo } from 'react';
import { differenceInCalendarDays, parseISO } from 'date-fns';
import {
  DUE_SOON_HORIZON_DAYS,
  getDueSoon,
  type DueItem,
} from '../mock-data/dueSoon';
import { useTasks } from './useTasks';

/**
 * Everything due across the app, soonest first: open tasks from the API plus
 * bills, renewals, expiries and appointments (still mock data). Home's
 * "Due soon" and the notification bell both read from here.
 */
export function useDueItems(horizonDays = DUE_SOON_HORIZON_DAYS): {
  items: DueItem[];
  isLoading: boolean;
} {
  const { tasks, isLoading } = useTasks();

  const items = useMemo(() => {
    const today = new Date();
    const taskItems: DueItem[] = tasks
      .filter((t) => !t.done && t.dueOn)
      .map((t) => ({
        id: `task-${t.id}`,
        title: t.title,
        category: 'Tasks',
        due: parseISO(t.dueOn as string),
      }))
      .filter((i) => differenceInCalendarDays(i.due, today) <= horizonDays);
    return [...getDueSoon(today, horizonDays), ...taskItems].sort(
      (a, b) => a.due.getTime() - b.due.getTime(),
    );
  }, [tasks, horizonDays]);

  return { items, isLoading };
}
