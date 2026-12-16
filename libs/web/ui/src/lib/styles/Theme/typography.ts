import type { TypographyVariantsOptions } from '@mui/material/styles';

export const typography: TypographyVariantsOptions = {
  fontFamily: '"Nunito Variable", "Nunito", system-ui, sans-serif',
  h4: { fontWeight: 800 },
  h5: { fontWeight: 800 },
  h6: { fontWeight: 700 },
  button: { textTransform: 'none', fontWeight: 700 },
};

/** Typefaces the user can pick in Settings. */
export const FONT_FAMILIES = {
  handwritten: '"Kalam", "Comic Neue", "Segoe Print", cursive',
  rounded: '"Nunito Variable", "Nunito", system-ui, sans-serif',
  figtree: '"Figtree", system-ui, sans-serif',
  neat: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
} as const;
export type FontFamilyKey = keyof typeof FONT_FAMILIES;
