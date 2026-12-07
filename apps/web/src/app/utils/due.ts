import {
  getDueInfo,
  getDueLabel,
  type DueStatus,
} from '@life-ledger/shared-utils';

/** Bills are "soon" 3 days out; renewals and expiries need more notice. */
export const SOON_DAYS = {
  bills: 3,
  renewals: 15,
  documents: 30,
  health: 7,
} as const;

/** Status + label for a StatusChip, e.g. { status: 'soon', label: 'In 2 days' }. */
export function dueChip(
  due: Date,
  soonWindowDays: number,
): { status: DueStatus; label: string } {
  const info = getDueInfo(due, new Date(), soonWindowDays);
  return { status: info.status, label: getDueLabel(info) };
}
