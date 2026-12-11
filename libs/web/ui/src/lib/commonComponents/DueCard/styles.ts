import { Card, Typography } from '@mui/material';
import { alpha, keyframes, styled } from '@mui/material/styles';
import type { DueStatus } from '@life-ledger/shared-utils';
import { reducedMotion, riseIn } from '../../styles/Theme/animations';
import { statusColors } from '../StatusChip/styles';

/** Liquid pours in from the bottom of the card. */
const fillUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

/** Wave surface rolls sideways forever (the strip is 2x wide, so it loops). */
const roll = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

/** A nudge on hover: the liquid rocks and settles, like a tilted glass. */
const slosh = keyframes`
  0% { transform: rotate(0) translateY(0); }
  25% { transform: rotate(-4deg) translateY(-4px); }
  50% { transform: rotate(3deg) translateY(2px); }
  75% { transform: rotate(-1.5deg) translateY(-1px); }
  100% { transform: rotate(0) translateY(0); }
`;

/** Bubbles rise through overdue liquid and pop at the surface. */
const bubble = keyframes`
  0% { transform: translateY(0) scale(.6); opacity: 0; }
  20% { opacity: .9; }
  100% { transform: translateY(-120px) scale(1); opacity: 0; }
`;

/** One wave period as an SVG, tiled across a double-width strip. */
const waveSvg = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 16' preserveAspectRatio='none'><path d='M0 8 Q25 0 50 8 T100 8 V16 H0Z' fill='${color}'/></svg>`,
  )}")`;

export const CardRoot = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'delayMs',
})<{ delayMs: number }>(({ theme, delayMs }) => ({
  position: 'relative',
  isolation: 'isolate',
  animation: `${riseIn} .45s ease-out ${delayMs}ms both`,
  transition: 'transform .2s ease, box-shadow .2s ease',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: `0 12px 26px ${alpha(theme.palette.pastel.lavender, 0.22)}`,
  },
  '&:hover .due-liquid-body': { animation: `${slosh} .9s ease-in-out` },
  '&:hover .due-wave': { animationDuration: '1.6s' },
  ...reducedMotion,
}));

export const AccentStrip = styled('div', {
  shouldForwardProp: (prop) => prop !== 'status',
})<{ status: DueStatus }>(({ theme, status }) => ({
  position: 'relative',
  height: 6,
  backgroundColor: statusColors(theme, status)[0],
}));

/**
 * The liquid: a box anchored to the card's bottom whose height is the
 * urgency level. It pours in after the card appears.
 */
export const Liquid = styled('div', {
  shouldForwardProp: (p) =>
    !['level', 'status', 'delayMs'].includes(p as string),
})<{ level: number; status: DueStatus; delayMs: number }>(
  ({ level, delayMs }) => ({
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: `${level}%`,
    zIndex: -1,
    pointerEvents: 'none',
    animation: `${fillUp} 1.2s cubic-bezier(.3,.8,.3,1) ${delayMs + 250}ms both`,
    ...reducedMotion,
  }),
);

/** Inner layer that sloshes on hover (separate from the pour-in). */
export const LiquidBody = styled('div', {
  shouldForwardProp: (p) => p !== 'status',
})<{ status: DueStatus }>(({ theme, status }) => ({
  position: 'absolute',
  inset: '0 -10%',
  transformOrigin: '50% 100%',
  backgroundColor: alpha(statusColors(theme, status)[0], 0.32),
  ...reducedMotion,
}));

/** Two wave strips on the surface, drifting at different speeds. */
export const Wave = styled('div', {
  shouldForwardProp: (p) => !['status', 'back'].includes(p as string),
})<{ status: DueStatus; back?: boolean }>(({ theme, status, back }) => ({
  position: 'absolute',
  left: 0,
  bottom: '100%',
  width: '200%',
  height: back ? 14 : 12,
  marginBottom: -1,
  backgroundImage: waveSvg(
    alpha(statusColors(theme, status)[0], back ? 0.18 : 0.32),
  ),
  backgroundSize: '50% 100%',
  backgroundRepeat: 'repeat-x',
  transform: back ? 'translateX(-25%)' : undefined,
  animation: `${roll} ${back ? 7 : 4.5}s linear infinite${back ? ' reverse' : ''}`,
  ...reducedMotion,
}));

export const Bubble = styled('span', {
  shouldForwardProp: (p) => !['x', 'delayS', 'size'].includes(p as string),
})<{ x: number; delayS: number; size: number }>(
  ({ theme, x, delayS, size }) => ({
    position: 'absolute',
    bottom: 6,
    left: `${x}%`,
    width: size,
    height: size,
    borderRadius: '50%',
    border: `1.5px solid ${alpha(theme.palette.pastel.rose, 0.8)}`,
    backgroundColor: alpha(theme.palette.background.paper, 0.5),
    animation: `${bubble} 2.6s ease-in ${delayS}s infinite`,
    ...reducedMotion,
  }),
);

export const Body = styled('div')(({ theme }) => ({
  position: 'relative',
  padding: theme.spacing(2, 2.5, 2.5),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(0.5),
}));

export const Category = styled(Typography)(({ theme }) => ({
  fontSize: 12,
  color: theme.palette.text.secondary,
}));

export const Title = styled(Typography)({ fontWeight: 800 });

export const Meta = styled(Typography)(({ theme }) => ({
  fontSize: 14,
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(1),
}));
