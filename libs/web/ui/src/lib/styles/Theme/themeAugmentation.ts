import type { pastel } from './colors';

// Expose the raw pastel tokens on the theme: theme.palette.pastel.mint
declare module '@mui/material/styles' {
  interface Palette {
    pastel: typeof pastel;
  }
  interface PaletteOptions {
    pastel?: typeof pastel;
  }
}

export {};
