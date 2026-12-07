import { createTheme } from '@mui/material/styles';
import { colors } from './colors';
import { typography } from './typography';
import { components } from './components';
import './themeAugmentation';

export { pastel } from './colors';
export type { PastelColor } from './colors';
export * from './animations';

export const theme = createTheme({
  palette: colors,
  shape: { borderRadius: 16 },
  typography,
  components,
});
