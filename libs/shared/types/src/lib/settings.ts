/** Pastels that can lead the UI (buttons, active nav, focus rings). */
export const ACCENT_COLORS = [
  'lavender',
  'mint',
  'peach',
  'rose',
  'sky',
] as const;
export type AccentColor = (typeof ACCENT_COLORS)[number];

export const THEME_MODES = ['light', 'dark', 'system'] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export const FONT_STYLES = [
  'handwritten',
  'rounded',
  'figtree',
  'neat',
] as const;
export type FontStyle = (typeof FONT_STYLES)[number];

export const FONT_SIZES = ['small', 'medium', 'large'] as const;
export type FontSize = (typeof FONT_SIZES)[number];

export const DISPLAY_NAME_MAX = 30;
/** Seen-alert keys kept; old ones are pruned by the client. */
export const SEEN_ALERTS_MAX = 500;
export const ALERT_KEY_MAX = 120;

/** Where the voice button was dragged to, in px from the top-left. */
export interface ScreenPoint {
  x: number;
  y: number;
}

/** Everything the user has chosen. One record for now; one per user once auth lands. */
export interface UserSettings {
  themeMode: ThemeMode;
  /** Colour that leads the UI: buttons, active nav, focus rings. */
  accent: AccentColor;
  /** Shown in the Home greeting; empty for none. */
  displayName: string;
  /** Typeface for the whole app. */
  fontStyle: FontStyle;
  /** Scales text and layout together. */
  fontSize: FontSize;
  /** Sparkle bursts and glows on ticking tasks and creating notes. */
  celebrations: boolean;
  /** Turn off all motion in the app, whatever the OS says. */
  reduceMotion: boolean;
  /** Ask before a note is deleted. */
  confirmDelete: boolean;
  /** Bell alerts already looked at ("<id>@<due date>"). */
  seenAlerts: string[];
  /** null = the voice button's default corner. */
  voiceFab: ScreenPoint | null;
}

export const DEFAULT_SETTINGS: UserSettings = {
  themeMode: 'system',
  accent: 'lavender',
  displayName: '',
  fontStyle: 'rounded',
  fontSize: 'medium',
  celebrations: true,
  reduceMotion: false,
  confirmDelete: true,
  seenAlerts: [],
  voiceFab: null,
};
