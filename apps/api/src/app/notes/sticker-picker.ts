import { NOTE_STICKERS, type NoteSticker } from '@life-ledger/shared-types';

/** A sticker may only come back after this many other stickers were used. */
export const STICKER_REPEAT_GAP = 3;

/**
 * Random sticker that avoids the most recent picks, so the board feels varied:
 * with 8 stickers and a gap of 3, any sticker repeats only after 3+ others.
 */
export function pickSticker(
  recent: (NoteSticker | null)[],
  random: () => number = Math.random,
): NoteSticker {
  const avoid = new Set(recent.slice(0, STICKER_REPEAT_GAP));
  const pool = NOTE_STICKERS.filter((s) => !avoid.has(s));
  return pool[Math.floor(random() * pool.length)];
}
