import type { PastelPalette } from './colors';

// Expose the raw pastel tokens on the theme: theme.palette.pastel.mint
declare module '@mui/material/styles' {
  interface Palette {
    pastel: PastelPalette;
  }
  interface PaletteOptions {
    pastel?: PastelPalette;
  }
}

export {};
