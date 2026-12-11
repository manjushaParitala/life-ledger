import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  CssBaseline,
  GlobalStyles,
  ThemeProvider,
  useMediaQuery,
} from '@mui/material';
import {
  ACCENT_COLORS,
  createAppTheme,
  type AccentColor,
  type ColorMode,
} from '@life-ledger/ui';

export type ThemeMode = ColorMode | 'system';
export const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system'];
export const DISPLAY_NAME_MAX = 30;

export interface Settings {
  themeMode: ThemeMode;
  /** Colour that leads the UI: buttons, active nav, focus rings. */
  accent: AccentColor;
  /** Shown in the Home greeting; empty for none. */
  displayName: string;
  /** Sparkle bursts and glows on ticking tasks and creating notes. */
  celebrations: boolean;
  /** Turn off all motion in the app, whatever the OS says. */
  reduceMotion: boolean;
  /** Ask before a note is deleted. */
  confirmDelete: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  themeMode: 'system',
  accent: 'lavender',
  displayName: '',
  celebrations: true,
  reduceMotion: false,
  confirmDelete: true,
};
const DEFAULTS = DEFAULT_SETTINGS;

const bool = (v: unknown, fallback: boolean) =>
  typeof v === 'boolean' ? v : fallback;
/** Preferences are per device, so they live in this browser's storage. */
const STORAGE_KEY = 'life-ledger:settings';

/** Read saved settings, ignoring anything missing or malformed. */
function load(): Settings {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return {
      themeMode: THEME_MODES.includes(raw.themeMode)
        ? raw.themeMode
        : DEFAULTS.themeMode,
      accent: ACCENT_COLORS.includes(raw.accent) ? raw.accent : DEFAULTS.accent,
      displayName:
        typeof raw.displayName === 'string'
          ? raw.displayName.slice(0, DISPLAY_NAME_MAX)
          : DEFAULTS.displayName,
      celebrations: bool(raw.celebrations, DEFAULTS.celebrations),
      reduceMotion: bool(raw.reduceMotion, DEFAULTS.reduceMotion),
      confirmDelete: bool(raw.confirmDelete, DEFAULTS.confirmDelete),
    };
  } catch {
    return DEFAULTS;
  }
}

interface SettingsContextValue {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  /** Put every preference back to its default. */
  reset: () => void;
  /** The mode actually shown: 'system' resolved against the OS. */
  colorMode: ColorMode;
}

/**
 * "Reduce animations": finish every animation and transition instantly.
 * Near-zero durations (not `none`) so elements still land in their end state.
 */
const STILL = {
  '*, *::before, *::after': {
    animationDuration: '0.01ms !important',
    animationIterationCount: '1 !important',
    animationDelay: '0ms !important',
    transitionDuration: '0.01ms !important',
    transitionDelay: '0ms !important',
    scrollBehavior: 'auto !important',
  },
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

/** Holds the user's preferences and applies the theme they pick. */
export function SettingsProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  // Read synchronously so the first paint already has the right theme.
  const [settings, setSettings] = useState<Settings>(load);
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)', {
    noSsr: true,
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const update = useCallback(
    (patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })),
    [],
  );

  const reset = useCallback(() => setSettings(DEFAULTS), []);

  const systemMode: ColorMode = prefersDark ? 'dark' : 'light';
  const colorMode: ColorMode =
    settings.themeMode === 'system' ? systemMode : settings.themeMode;
  const { accent } = settings;
  const theme = useMemo(
    () => createAppTheme(colorMode, accent),
    [colorMode, accent],
  );
  const value = useMemo(
    () => ({ settings, update, reset, colorMode }),
    [settings, update, reset, colorMode],
  );

  return (
    <SettingsContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {settings.reduceMotion && <GlobalStyles styles={STILL} />}
        {children}
      </ThemeProvider>
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
