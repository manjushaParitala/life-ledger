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

// Pastels are light, so text on them is dark ink, not white.
const tone = (main: string) => ({ main, contrastText: pastel.ink });

export const colors = {
  primary: tone(pastel.lavender),
  secondary: tone(pastel.mint),
  success: tone(pastel.mint),
  warning: tone(pastel.peach),
  error: tone(pastel.rose),
  info: tone(pastel.sky),
  background: { default: pastel.canvas, paper: pastel.white },
  text: { primary: pastel.ink, secondary: pastel.inkMuted },
  pastel,
};
