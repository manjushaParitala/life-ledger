import { alpha, type Components, type Theme } from '@mui/material/styles';
import { pastel } from './colors';

export const components: Components<Theme> = {
  MuiButton: { defaultProps: { disableElevation: true } },
  MuiPaper: {
    styleOverrides: {
      rounded: { boxShadow: `0 8px 24px ${alpha(pastel.lavender, 0.12)}` },
    },
  },
  MuiChip: { styleOverrides: { root: { fontWeight: 700 } } },
};
