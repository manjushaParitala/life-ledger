import { useId } from 'react';
import { darken, useTheme } from '@mui/material/styles';

/** App mark: an open ledger with a sprout growing from its spine. */
export function Logo({ size = 32 }: Readonly<{ size?: number }>) {
  const { pastel } = useTheme().palette;
  const gradient = useId();
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={pastel.lavender} />
          <stop offset="1" stopColor={darken(pastel.lavender, 0.25)} />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${gradient})`} />
      <path
        d="M16 20.5V12.5"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M16 15.2C12.6 15.4 10.4 13.4 10.2 10C13.6 9.8 15.8 11.8 16 15.2Z"
        fill={pastel.mint}
      />
      <path
        d="M16 13C16.2 9.4 18.6 7.2 22.2 7C22.4 10.6 20 12.8 16 13Z"
        fill={pastel.mint}
      />
      <path
        d="M5.5 19.2C9.2 17.6 13 18.2 16 20.6V26.2C13 23.9 9.2 23.3 5.5 24.8Z"
        fill="#fff"
      />
      <path
        d="M26.5 19.2C22.8 17.6 19 18.2 16 20.6V26.2C19 23.9 22.8 23.3 26.5 24.8Z"
        fill="#fff"
        fillOpacity={0.85}
      />
    </svg>
  );
}
