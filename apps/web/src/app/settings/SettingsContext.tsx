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
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createAppTheme, type ColorMode } from '@life-ledger/ui';
import {
  DEFAULT_SETTINGS,
  SEEN_ALERTS_MAX,
  type UserSettings,
} from '@life-ledger/shared-types';
import { settingsApi } from '../services/settingsApi';

export {
  DEFAULT_SETTINGS,
  DISPLAY_NAME_MAX,
  THEME_MODES,
  type ThemeMode,
} from '@life-ledger/shared-types';
/** Every preference the user can set, plus small bits of remembered UI state. */
export type Settings = UserSettings;

const QUERY_KEY = ['settings'] as const;
/** Wait this long after the last change before saving, so typing a name is one request. */
const SAVE_DELAY_MS = 500;

/** Keys earlier versions kept in localStorage; moved to the API, then deleted. */
const LEGACY_KEYS = {
  settings: 'life-ledger:settings',
  seen: 'life-ledger:seen-alerts',
  fab: 'life-ledger:voice-fab',
};

/** Whatever the old localStorage held, as a patch. The API validates it. */
function takeLegacy(): Partial<Settings> | null {
  const read = (key: string) => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? 'null');
    } catch {
      return null;
    }
  };
  const prefs = read(LEGACY_KEYS.settings);
  const seen = read(LEGACY_KEYS.seen);
  const fab = read(LEGACY_KEYS.fab);
  if (!prefs && !seen && !fab) return null;
  // Only keys the API knows; anything else would get the whole patch refused.
  const patch: Partial<Settings> = Object.fromEntries(
    Object.entries(prefs ?? {}).filter(
      ([k]) => k in DEFAULT_SETTINGS && k !== 'seenAlerts' && k !== 'voiceFab',
    ),
  );
  if (Array.isArray(seen)) patch.seenAlerts = seen.slice(-SEEN_ALERTS_MAX);
  if (typeof fab?.x === 'number' && typeof fab?.y === 'number')
    patch.voiceFab = { x: Math.round(fab.x), y: Math.round(fab.y) };
  return patch;
}

/** Any key this app has ever written, whatever version wrote it. */
const OWN_PREFIXES = ['life-ledger', 'lifeledger'];

const clearLegacy = () => {
  const own = Object.keys(localStorage).filter((k) =>
    OWN_PREFIXES.some((p) => k.toLowerCase().startsWith(p)),
  );
  own.forEach((k) => localStorage.removeItem(k));
};

interface SettingsContextValue {
  settings: Settings;
  /** Shown at once, saved to the API shortly after. */
  update: (patch: Partial<Settings>) => void;
  /** Put every preference back to its default (keeps seen alerts and the mic's spot). */
  reset: () => void;
  /** false until the saved settings have arrived (defaults until then). */
  ready: boolean;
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

/** Text size, as a zoom on the app (text, spacing and tiles grow together). */
const TEXT_SCALE: Record<Settings['fontSize'], number> = {
  small: 0.9,
  medium: 1,
  large: 1.12,
};

/**
 * Zoom the page and the pop-ups that render outside it. The voice button sits
 * outside the zoomed area on purpose: its drag maths is in screen pixels.
 */
const textScale = (zoom: number) => ({
  '[data-zoom], .MuiDialog-paper, .MuiPopover-paper, .MuiDrawer-paper, .MuiTooltip-tooltip, .MuiMenu-paper':
    { zoom },
});

const SettingsContext = createContext<SettingsContextValue | null>(null);

/** Holds the user's preferences and applies the theme they pick. */
export function SettingsProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: QUERY_KEY,
    queryFn: settingsApi.get,
    staleTime: Infinity,
  });
  // What's on screen: the server's copy plus edits not yet saved.
  const [pending, setPending] = useState<Partial<Settings>>({});
  const settings = useMemo<Settings>(
    () => ({ ...DEFAULT_SETTINGS, ...query.data, ...pending }),
    [query.data, pending],
  );
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)', {
    noSsr: true,
  });

  // One-time move from localStorage to the API, then storage is left empty.
  useEffect(() => {
    const legacy = takeLegacy();
    if (!legacy) {
      clearLegacy(); // nothing worth moving; just sweep stragglers
      return;
    }
    settingsApi
      .update(legacy)
      .catch(() => settingsApi.update({})) // malformed old data: drop it
      .then((saved) => {
        queryClient.setQueryData(QUERY_KEY, saved);
        clearLegacy();
      })
      .catch(() => undefined); // API down: try again next load
  }, [queryClient]);

  // Debounced save of everything changed since the last one.
  useEffect(() => {
    if (Object.keys(pending).length === 0) return;
    const timer = window.setTimeout(() => {
      const sent = pending;
      settingsApi
        .update(sent)
        .then((saved) => {
          queryClient.setQueryData(QUERY_KEY, saved);
          // Drop what was saved, keep anything edited while it was in flight.
          setPending((p) => {
            const rest = { ...p };
            for (const k of Object.keys(sent) as (keyof Settings)[])
              if (rest[k] === sent[k]) delete rest[k];
            return rest;
          });
        })
        .catch(() => undefined); // stays pending; the next change retries
    }, SAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [pending, queryClient]);

  const update = useCallback(
    (patch: Partial<Settings>) => setPending((p) => ({ ...p, ...patch })),
    [],
  );

  // Preferences only: seen alerts and the mic's spot aren't preferences.
  const reset = useCallback(() => {
    const { seenAlerts: _s, voiceFab: _f, ...prefs } = DEFAULT_SETTINGS;
    update(prefs);
  }, [update]);

  const ready = query.isSuccess || query.isError;

  const systemMode: ColorMode = prefersDark ? 'dark' : 'light';
  const colorMode: ColorMode =
    settings.themeMode === 'system' ? systemMode : settings.themeMode;
  const { accent, fontStyle, fontSize } = settings;
  const theme = useMemo(
    () =>
      createAppTheme(colorMode, accent, {
        font: fontStyle,
      }),
    [colorMode, accent, fontStyle],
  );
  const value = useMemo(
    () => ({ settings, update, reset, ready, colorMode }),
    [settings, update, reset, ready, colorMode],
  );

  return (
    <SettingsContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        <GlobalStyles styles={textScale(TEXT_SCALE[fontSize])} />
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
