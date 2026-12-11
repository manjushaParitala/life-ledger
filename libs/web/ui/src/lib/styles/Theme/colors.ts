// Pastel tokens. Status colours carry meaning across the app:
// mint = paid/done, peach = due soon, rose = overdue, sky = info.
export const pastel = {
  lavender: '#A78BFA',
  lavenderLight: '#C4B5FD',
  lavenderSoft: '#EDE7FE',
  mint: '#6EE7B7',
  mintSoft: '#E3FBF1',
  peach: '#FDBA8C',
  peachSoft: '#FFF1E6',
  rose: '#F9A8B8',
  roseSoft: '#FEECEF',
  sky: '#93C5FD',
  skySoft: '#E8F2FF',
  butter: '#FDD663',
  butterDeep: '#F6BE3B',
  butterSoft: '#FEF9E1',
  ink: '#3B3355',
  inkMuted: '#7A7295',
  canvas: '#FAF7FF',
  white: '#FFFFFF',
} as const;

export type PastelColor = keyof typeof pastel;
/** A full set of pastel tokens: same names in every mode, different values. */
export type PastelPalette = Record<PastelColor, string>;

/**
 * Dark mode: the soft tints become deep, muted surfaces, the strong pastels
 * get a little richer, and `ink` (text and icons) turns light.
 */
export const darkPastel: PastelPalette = {
  lavender: '#9D88F7',
  lavenderLight: '#7C68D6',
  lavenderSoft: '#2D2645',
  mint: '#4CC596',
  mintSoft: '#1C3830',
  peach: '#EE9F6B',
  peachSoft: '#3B2B21',
  rose: '#E7889C',
  roseSoft: '#3C2430',
  sky: '#78AEEF',
  skySoft: '#1E2C41',
  butter: '#E6C04F',
  butterDeep: '#D7A72C',
  butterSoft: '#37311D',
  ink: '#ECE8F7',
  inkMuted: '#A9A2C2',
  canvas: '#15121E',
  white: '#201C2C',
};

/** Text on the strong pastels (buttons, badges) stays dark in both modes. */
const ON_PASTEL = pastel.ink;

export type ColorMode = 'light' | 'dark';

/** Pastels that can lead the UI (buttons, active nav, focus rings). */
export const ACCENT_COLORS = [
  'lavender',
  'mint',
  'peach',
  'rose',
  'sky',
] as const;
export type AccentColor = (typeof ACCENT_COLORS)[number];

export const buildColors = (
  mode: ColorMode,
  accent: AccentColor = 'lavender',
) => {
  const p: PastelPalette = mode === 'dark' ? darkPastel : pastel;
  // Pastels are light, so text on them is dark ink, not white.
  const tone = (main: string) => ({ main, contrastText: ON_PASTEL });
  return {
    mode,
    // `light` is the accent's soft tint: active nav, selected states.
    primary: { ...tone(p[accent]), light: p[`${accent}Soft`] },
    secondary: tone(p.mint),
    success: tone(p.mint),
    warning: tone(p.peach),
    error: tone(p.rose),
    info: tone(p.sky),
    background: { default: p.canvas, paper: p.white },
    text: { primary: p.ink, secondary: p.inkMuted },
    divider: mode === 'dark' ? 'rgba(236,232,247,0.12)' : 'rgba(59,51,85,0.12)',
    pastel: p,
  };
};

/** Light colours, kept for anything that needs them outside a theme. */
export const colors = buildColors('light');
