import { Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { popIn, reducedMotion, wobble } from '../../styles/Theme/animations';
import type { PastelColor } from '../../styles/Theme/colors';

export const StatGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(2),
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
}));

export const Tile = styled('div', {
  shouldForwardProp: (p) =>
    !['tint', 'delayMs', 'clickable', 'active'].includes(p as string),
})<{ tint: PastelColor; delayMs: number; clickable: boolean; active: boolean }>(
  ({ theme, tint, delayMs, clickable, active }) => ({
    cursor: clickable ? 'pointer' : 'default',
    transition: 'transform .2s, box-shadow .2s, outline-color .2s',
    // Selected: an accent ring and a slight lift.
    outline: `2px solid ${active ? theme.palette.primary.main : 'transparent'}`,
    outlineOffset: 2,
    ...(active && { transform: 'translateY(-2px)' }),
    ...(clickable && {
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: `0 10px 22px ${alpha(theme.palette.pastel.lavender, 0.18)}`,
      },
      '&:focus-visible': {
        outline: `2px solid ${alpha(theme.palette.pastel.ink, 0.4)}`,
        outlineOffset: 2,
      },
    }),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    padding: theme.spacing(2, 2.25),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.pastel[tint],
    boxShadow: `0 6px 18px ${alpha(theme.palette.pastel.lavender, 0.1)}`,
    animation: `${popIn} .45s cubic-bezier(.2,.9,.3,1.2) ${delayMs}ms both`,
    '@media (prefers-reduced-motion: no-preference)': {
      '&:hover .stat-icon': { animation: `${wobble} .6s ease-in-out` },
    },
    ...reducedMotion,
  }),
);

export const IconBubble = styled('span', {
  shouldForwardProp: (p) => p !== 'delayMs',
})<{ delayMs: number }>(({ theme, delayMs }) => ({
  animation: `${popIn} .4s cubic-bezier(.2,.9,.3,1.4) ${delayMs + 250}ms both`,
  ...reducedMotion,
  display: 'flex',
  padding: theme.spacing(1),
  borderRadius: '50%',
  backgroundColor: alpha(theme.palette.background.paper, 0.8),
  color: theme.palette.pastel.ink,
}));

export const Value = styled(Typography)({
  fontVariantNumeric: 'tabular-nums',
  fontSize: 22,
  fontWeight: 800,
  lineHeight: 1.2,
});

export const Label = styled(Typography)(({ theme }) => ({
  fontSize: 13,
  fontWeight: 600,
  color: theme.palette.text.secondary,
}));
