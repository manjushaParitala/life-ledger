import type { PastelColor } from '@life-ledger/ui';
import type { TaskPriority } from '@life-ledger/shared-types';

/** Pastel per priority: the dot on each row, and the dialog's tint. */
export const PRIORITY_COLOR: Record<TaskPriority, PastelColor> = {
  high: 'rose',
  medium: 'peach',
  low: 'sky',
};
