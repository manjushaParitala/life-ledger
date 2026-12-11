import { createTheme } from '@mui/material/styles';
import { buildColors, type AccentColor, type ColorMode } from './colors';
import { typography } from './typography';
import { components } from './components';
import './themeAugmentation';

export { pastel } from './colors';
export { ACCENT_COLORS, darkPastel } from './colors';
export type {
  AccentColor,
  ColorMode,
  PastelColor,
  PastelPalette,
} from './colors';
export * from './animations';

/** The app theme for one colour mode; every component reads colours from it. */
export const createAppTheme = (mode: ColorMode, accent?: AccentColor) =>
  createTheme({
    palette: buildColors(mode, accent),
    shape: { borderRadius: 16 },
    typography,
    components,
  });

/** Light theme, for tests and anything rendered outside the settings. */
export const theme = createAppTheme('light');
