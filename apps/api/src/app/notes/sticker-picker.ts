import {
  NOTE_COLORS,
  NOTE_STICKERS,
  type NoteColor,
  type NoteSticker,
} from '@life-ledger/shared-types';

/** A sticker may only come back after this many other stickers (8 total). */
export const STICKER_REPEAT_GAP = 3;
/** A colour may only come back after this many other colours (5 total). */
export const COLOR_REPEAT_GAP = 2;

/** Random pick from `options`, skipping the `gap` most recent values. */
export function pickVaried<T>(
  options: readonly T[],
  recent: (T | null)[],
  gap: number,
  random: () => number = Math.random,
): T {
  const avoid = new Set(recent.slice(0, gap));
  const pool = options.filter((o) => !avoid.has(o));
  return pool[Math.floor(random() * pool.length)];
}

export const pickSticker = (recent: (NoteSticker | null)[]) =>
  pickVaried(NOTE_STICKERS, recent, STICKER_REPEAT_GAP);

export const pickColor = (recent: (NoteColor | null)[]) =>
  pickVaried(NOTE_COLORS, recent, COLOR_REPEAT_GAP);
