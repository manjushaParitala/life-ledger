import type { ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '../styles/Theme';

/** Render a component inside the LifeLedger theme, for tests. */
export const renderWithTheme = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'queries'>,
) => render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>, options);
