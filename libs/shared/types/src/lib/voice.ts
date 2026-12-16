import type { ExpenseInput } from './expense';
import type { NoteInput } from './note';
import type { TaskInput } from './task';

export const VOICE_TEXT_MAX = 1000;

/** What the client sends: the spoken words plus its clock, so "tomorrow 6PM" resolves locally. */
export interface VoiceParseRequest {
  text: string;
  /** Client's current time, ISO 8601 with offset. */
  now: string;
  /** IANA zone, e.g. 'Asia/Kolkata'. */
  timeZone: string;
}

/** A filled-in form for the user to confirm; nothing is saved yet. */
export type VoiceDraft =
  | { kind: 'note'; note: Pick<NoteInput, 'title' | 'content' | 'reminderAt'> }
  | { kind: 'task'; task: TaskInput }
  | { kind: 'expense'; expense: ExpenseInput }
  | { kind: 'unknown'; reason: string };
