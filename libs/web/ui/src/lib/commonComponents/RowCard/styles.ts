import { Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import {
  reducedMotion,
  riseIn,
  shake,
  wobble,
} from '../../styles/Theme/animations';
import type { PastelColor } from '../../styles/Theme/colors';

export const Row = styled('div', {
  shouldForwardProp: (p) =>
    !['delayMs', 'muted', 'clickable'].includes(p as string),
})<{ delayMs: number; muted: boolean; clickable: boolean }>(
  ({ theme, delayMs, muted, clickable }) => ({
    cursor: clickable ? 'pointer' : 'default',
    '&:focus-visible': {
      outline: `2px solid ${alpha(theme.palette.pastel.ink, 0.4)}`,
      outlineOffset: 2,
    },
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.75),
    padding: theme.spacing(1.5, 2),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    boxShadow: `0 4px 14px ${alpha(theme.palette.pastel.lavender, 0.1)}`,
    opacity: muted ? 0.65 : 1,
    transition: 'transform .2s, box-shadow .2s, opacity .3s',
    animation: `${riseIn} .4s ease-out ${delayMs}ms both`,
    // Icon wiggles when the row is hovered or focused (skipped for reduced motion).
    '@media (prefers-reduced-motion: no-preference)': {
      '&:hover .row-icon, &:focus-visible .row-icon': {
        animation: `${wobble} .6s ease-in-out`,
      },
    },
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: `0 8px 20px ${alpha(theme.palette.pastel.lavender, 0.18)}`,
    },
    ...reducedMotion,
  }),
);

export const IconTile = styled('span', {
  shouldForwardProp: (p) => p !== 'tint' && p !== 'delayMs',
})<{ tint: PastelColor; delayMs: number }>(({ theme, tint, delayMs }) => ({
  // One little shake as the row arrives, just after it rises in.
  animation: `${shake} .6s ease-in-out ${delayMs + 350}ms`,
  ...reducedMotion,
  flexShrink: 0,
  display: 'flex',
  padding: theme.spacing(1),
  borderRadius: 12,
  backgroundColor: theme.palette.pastel[tint],
  color: theme.palette.pastel.ink,
}));

export const Text = styled('div')({ flexGrow: 1, minWidth: 0 });

export const Title = styled(Typography)({
  fontWeight: 700,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

/** Strike-through drawn as a growing line, so ticking an item "crosses it out". */
export const StrikeText = styled('span', {
  shouldForwardProp: (p) => p !== 'struck',
})<{ struck: boolean }>(({ struck }) => ({
  backgroundImage: 'linear-gradient(currentColor, currentColor)',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: '0 55%',
  backgroundSize: struck ? '100% 2px' : '0% 2px',
  transition: 'background-size .35s ease-out',
  ...reducedMotion,
}));

export const Subtitle = styled(Typography)(({ theme }) => ({
  fontSize: 13,
  color: theme.palette.text.secondary,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
}));

export const Trailing = styled('div')(({ theme }) => ({
  flexShrink: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: theme.spacing(0.5),
}));

/** Inner wrapper that does the hover wiggle (the tile itself does the arrival shake). */
export const IconWiggle = styled('span')({
  display: 'flex',
  ...reducedMotion,
});
