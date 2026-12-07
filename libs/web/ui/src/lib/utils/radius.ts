import type { Theme } from '@mui/material/styles';

/** Scale the theme's base corner radius (MUI 9 types it as number | string). */
export const radius = (theme: Theme, factor = 1): number =>
  Number.parseFloat(String(theme.shape.borderRadius)) * factor;
