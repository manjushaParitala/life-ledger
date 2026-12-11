import { Button, Typography } from '@mui/material';
import { alpha, keyframes, styled } from '@mui/material/styles';
import {
  bounce,
  heartbeat,
  popIn,
  riseIn,
  reducedMotion,
  sparkle,
  type PastelColor,
} from '@life-ledger/ui';

/** Header "New task" button, same feel as the Notes page's "New note". */
export const NewButton = styled(Button, {
  shouldForwardProp: (p) => p !== 'beckon',
})<{ beckon?: boolean }>(({ theme, beckon }) => ({
  // Nudge towards the first task when the list is empty.
  animation: beckon ? `${heartbeat} 1.8s ease-in-out infinite` : 'none',
  borderRadius: 999,
  padding: theme.spacing(1.25, 2.5),
  transition: 'transform .2s cubic-bezier(.2,.9,.3,1.4), box-shadow .2s',
  boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.35)}`,
  '&:hover': { transform: 'translateY(-2px) scale(1.03)' },
  '& .MuiButton-startIcon': { transition: 'transform .3s ease' },
  '&:hover .MuiButton-startIcon': { transform: 'rotate(90deg)' },
  ...reducedMotion,
}));

export const ProgressCard = styled('div')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(2, 2.5),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.pastel.mintSoft,
  animation: `${riseIn} .4s ease-out both`,
  ...reducedMotion,
}));

/** One confetti star flying out from the progress card when all is done. */
export const Confetti = styled('span', {
  shouldForwardProp: (p) =>
    !['x', 'y', 'tint', 'delayMs'].includes(p as string),
})<{ x: number; y: number; tint: PastelColor; delayMs: number }>(
  ({ theme, x, y, tint, delayMs }) => ({
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: 14,
    height: 14,
    pointerEvents: 'none',
    backgroundColor: theme.palette.pastel[tint],
    clipPath:
      'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)',
    animation: `${sparkle} 1.1s ease-out ${delayMs}ms both`,
    ...reducedMotion,
  }),
);

export const ProgressText = styled(Typography)({
  fontWeight: 800,
  whiteSpace: 'nowrap',
});

export const Track = styled('div')(({ theme }) => ({
  flexGrow: 1,
  height: 12,
  borderRadius: 999,
  overflow: 'hidden',
  backgroundColor: alpha(theme.palette.background.paper, 0.9),
}));

export const Fill = styled('div', { shouldForwardProp: (p) => p !== 'pct' })<{
  pct: number;
}>(({ theme, pct }) => ({
  width: `${pct}%`,
  height: '100%',
  borderRadius: 999,
  backgroundColor: theme.palette.pastel.mint,
  transition: 'width .5s cubic-bezier(.2,.9,.3,1.2)',
}));

/** Round pastel checkbox; pops and sparkles when ticked. */
export const Check = styled('button', {
  shouldForwardProp: (p) => p !== 'checked',
})<{ checked: boolean }>(({ theme, checked }) => ({
  position: 'relative',
  flexShrink: 0,
  width: 28,
  height: 28,
  padding: 0,
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer',
  borderRadius: '50%',
  border: `2px solid ${checked ? theme.palette.pastel.mint : alpha(theme.palette.pastel.ink, 0.25)}`,
  backgroundColor: checked
    ? theme.palette.pastel.mint
    : theme.palette.background.paper,
  color: theme.palette.pastel.ink,
  transition: 'background-color .2s, border-color .2s',
  animation: checked ? `${bounce} .45s ease` : 'none',
  '& svg': {
    fontSize: 18,
    animation: checked ? `${popIn} .3s ease-out` : 'none',
  },
  '&:hover': { borderColor: theme.palette.pastel.mint },
  '&:focus-visible': {
    outline: `2px solid ${alpha(theme.palette.pastel.ink, 0.5)}`,
    outlineOffset: 2,
  },
  ...reducedMotion,
}));

/** Positions one sparkle on a ring around the checkbox. */
export const Burst = styled('span', {
  shouldForwardProp: (p) => p !== 'angle',
})<{ angle: number }>(({ angle }) => ({
  position: 'absolute',
  left: '50%',
  top: '50%',
  width: 8,
  height: 8,
  marginLeft: -4,
  marginTop: -4,
  pointerEvents: 'none',
  transform: `rotate(${angle}deg) translateY(-20px)`,
}));

/** The sparkle itself; animates independently of its position. */
export const BurstDot = styled('span')(({ theme }) => ({
  display: 'block',
  width: '100%',
  height: '100%',
  backgroundColor: theme.palette.pastel.peach,
  clipPath:
    'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)',
  animation: `${sparkle} .6s ease-out both`,
  ...reducedMotion,
}));

/** How long a ticked task's slot takes to slide out and close up. */
export const LEAVE_MS = 450;

/** Fade and slide right, then close the gap so the rows below glide up. */
const slideAway = (gap: string) => keyframes`
  0% { opacity: 1; transform: none; max-height: 120px; }
  45% { opacity: 0; transform: translateX(32px); max-height: 120px; margin-bottom: 0; }
  100% { opacity: 0; transform: translateX(32px); max-height: 0; margin-bottom: ${gap}; }
`;

/** Wraps a task row; plays the exit when the task is about to move to Done. */
export const RowSlot = styled('div', {
  shouldForwardProp: (p) => p !== 'leaving',
})<{ leaving: boolean }>(({ theme, leaving }) => ({
  ...(leaving && {
    overflow: 'hidden',
    pointerEvents: 'none',
    // Negative stack gap, so the closed slot leaves no hole behind.
    animation: `${slideAway(theme.spacing(-1.25))} ${LEAVE_MS}ms ease-in forwards`,
  }),
  ...reducedMotion,
}));

export const PriorityDot = styled('span', {
  shouldForwardProp: (p) => p !== 'color',
})<{ color: PastelColor }>(({ theme, color }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  fontSize: 12,
  fontWeight: 700,
  padding: theme.spacing(0.25, 1),
  borderRadius: 999,
  backgroundColor: theme.palette.pastel[`${color}Soft` as PastelColor],
  '&::before': {
    content: '""',
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: theme.palette.pastel[color],
  },
}));
