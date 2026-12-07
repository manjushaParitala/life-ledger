import { differenceInCalendarDays } from 'date-fns';

export type DueStatus = 'overdue' | 'today' | 'soon' | 'upcoming';

/** Days before the due date at which an item counts as "soon". */
export const DUE_SOON_WINDOW_DAYS = 3;

export interface DueInfo {
  status: DueStatus;
  /** Calendar days until due; negative when overdue. */
  days: number;
}

/**
 * Single source of truth for "how urgent is this?". Shared by the web app
 * (cards, bell) and the API (reminder jobs) so both always agree.
 */
export function getDueInfo(
  due: Date,
  now: Date = new Date(),
  /** How many days ahead counts as "soon" (bills: 3, renewals/expiries: ~30). */
  soonWindowDays: number = DUE_SOON_WINDOW_DAYS,
): DueInfo {
  const days = differenceInCalendarDays(due, now);
  if (days < 0) return { status: 'overdue', days };
  if (days === 0) return { status: 'today', days };
  if (days <= soonWindowDays) return { status: 'soon', days };
  return { status: 'upcoming', days };
}

/** Human label for a due date, e.g. "Overdue by 2 days", "Today", "In 5 days". */
export function getDueLabel({ status, days }: DueInfo): string {
  const plural = (n: number) => `${n} day${n === 1 ? '' : 's'}`;
  if (status === 'overdue') return `Overdue by ${plural(-days)}`;
  if (status === 'today') return 'Today';
  return days === 1 ? 'Tomorrow' : `In ${plural(days)}`;
}
