/** Pastel colour names a note can use (matches the UI palette tokens). */
export const NOTE_COLORS = [
  'lavender',
  'mint',
  'peach',
  'rose',
  'sky',
] as const;
export type NoteColor = (typeof NOTE_COLORS)[number];

/** Animated stickers a note can wear. The server picks one at random when none is given. */
export const NOTE_STICKERS = [
  'buddy',
  'heart',
  'star',
  'cloud',
  'flower',
  'sun',
  'moon',
] as const;
export type NoteSticker = (typeof NOTE_STICKERS)[number];

export interface Note {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  pinned: boolean;
  sticker: NoteSticker | null;
  /** ISO date-time; when set, the reminder engine will notify the user. */
  reminderAt: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Fields the user edits; the rest is set by the system. */
export type NoteInput = Pick<Note, 'title' | 'content' | 'pinned'> & {
  /** Omitted = the server picks a random colour. */
  color?: NoteColor;
  /** null clears the reminder. */
  reminderAt?: string | null;
  /** null = let the server pick a random sticker. */
  sticker?: NoteSticker | null;
};

export const NOTE_TITLE_MAX = 120;
export const NOTE_CONTENT_MAX = 10_000;
