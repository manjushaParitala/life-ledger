import { useEffect, useState } from 'react';
import { useMediaQuery } from '@mui/material';
import { useSettings } from '../settings/SettingsContext';

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * Animates a number from 0 up to `target` (eased, fast then settling).
 * Jumps straight to the target when motion is reduced, in the app or the OS.
 */
export function useCountUp(target: number, durationMs = 900, delayMs = 0) {
  const { reduceMotion } = useSettings().settings;
  const osReduce = useMediaQuery('(prefers-reduced-motion: reduce)', {
    noSsr: true,
  });
  const still = reduceMotion || osReduce;
  const [value, setValue] = useState(still ? target : 0);

  useEffect(() => {
    if (still) {
      setValue(target);
      return;
    }
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now + delayMs;
      const t = Math.min(Math.max((now - start) / durationMs, 0), 1);
      setValue(target * easeOutCubic(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs, delayMs, still]);

  return value;
}
