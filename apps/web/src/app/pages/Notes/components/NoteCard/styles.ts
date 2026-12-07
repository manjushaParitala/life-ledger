import { Card, CardActionArea, IconButton, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import {
  bounce,
  glowPulse,
  popIn,
  popOut,
  radius,
  reducedMotion,
  sparkle,
  tapeDrop,
  hop,
  wiggle,
} from '@life-ledger/ui';
import type { NoteColor } from '@life-ledger/shared-types';

interface CardStyleProps {
  noteColor: NoteColor;
  tilt: number;
  delayMs: number;
  leaving: boolean;
  /** Just created: glow to draw the eye. */
  fresh: boolean;
}

const FORWARD_BLOCKLIST = new Set([
  'noteColor',
  'tilt',
  'delayMs',
  'leaving',
  'fresh',
  'bouncing',
  'spot',
  'ringing',
]);
const forward = (prop: string) => !FORWARD_BLOCKLIST.has(prop);

export const CardRoot = styled(Card, {
  shouldForwardProp: forward,
})<CardStyleProps>(({ theme, noteColor, tilt, delayMs, leaving, fresh }) => {
  const soft = theme.palette.pastel[`${noteColor}Soft` as const];
  const accent = theme.palette.pastel[noteColor];
  const enter = `${popIn} .45s cubic-bezier(.2,.9,.3,1.2) ${delayMs}ms both`;
  const glow = `${glowPulse(alpha(accent, 0.7))} 1.1s ease-out .35s 2`;
  return {
    position: 'relative',
    overflow: 'visible',
    breakInside: 'avoid',
    marginBottom: theme.spacing(2),
    backgroundColor: soft,
    border: `1.5px solid ${alpha(accent, 0.45)}`,
    boxShadow: `0 6px 18px ${alpha(accent, 0.18)}`,
    transform: `rotate(${tilt}deg)`,
    transition: 'transform .25s ease, box-shadow .25s ease',
    animation: leaving
      ? `${popOut} .25s ease-in forwards`
      : fresh
        ? `${enter}, ${glow}`
        : enter,
    '&:hover, &:focus-within': {
      transform: 'rotate(0deg) translateY(-4px)',
      boxShadow: `0 12px 28px ${alpha(accent, 0.3)}`,
    },
    '&:hover .note-actions, &:focus-within .note-actions': { opacity: 1 },
    // The sticker does a happy hop when the card is hovered.
    '&:hover .note-sticker': { animation: `${hop} .5s ease` },
    ...reducedMotion,
  };
});

export const Tape = styled('span', { shouldForwardProp: forward })<{
  noteColor: NoteColor;
}>(({ theme, noteColor }) => ({
  position: 'absolute',
  top: -10,
  left: '50%',
  width: 64,
  height: 20,
  transform: 'translateX(-50%) rotate(-3deg)',
  borderRadius: 4,
  backgroundColor: alpha(theme.palette.pastel[noteColor], 0.55),
  animation: `${tapeDrop} .5s cubic-bezier(.2,.9,.3,1.3) both`,
  ...reducedMotion,
}));

const SPARKLE_SPOTS = {
  topLeft: { top: -8, left: -8 },
  topRight: { top: -12, right: 18 },
  bottomRight: { bottom: -8, right: -6 },
} as const;
export type SparkleSpot = keyof typeof SPARKLE_SPOTS;

export const Sparkle = styled('span', { shouldForwardProp: forward })<{
  spot: SparkleSpot;
  delayMs: number;
}>(({ theme, spot, delayMs }) => ({
  position: 'absolute',
  ...SPARKLE_SPOTS[spot],
  width: 16,
  height: 16,
  pointerEvents: 'none',
  backgroundColor: theme.palette.pastel.peach,
  clipPath:
    'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)',
  animation: `${sparkle} .9s ease-out ${delayMs}ms both`,
  ...reducedMotion,
}));

export const ActionArea = styled(CardActionArea)(({ theme }) => ({
  padding: theme.spacing(2.5, 2.5, 2),
  borderRadius: radius(theme),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(1),
}));

export const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 800,
  fontSize: 17,
  paddingRight: theme.spacing(8),
}));

export const Content = styled(Typography)(({ theme }) => ({
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
  color: theme.palette.text.secondary,
  fontSize: 14.5,
  display: '-webkit-box',
  WebkitLineClamp: 4, // keep cards compact; full text opens in the editor
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
}));

export const Footer = styled('div')(({ theme }) => ({
  paddingRight: 40, // room for the corner sticker
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  flexWrap: 'wrap',
  marginTop: theme.spacing(0.5),
  fontSize: 12,
  color: theme.palette.text.secondary,
}));

export const ReminderBadge = styled('span', { shouldForwardProp: forward })<{
  ringing?: boolean;
}>(({ theme, ringing }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  padding: theme.spacing(0.25, 1),
  borderRadius: 999,
  backgroundColor: alpha(theme.palette.background.paper, 0.75),
  fontWeight: 700,
  color: theme.palette.text.primary,
  '& svg': {
    fontSize: 14,
    transformOrigin: 'top center',
    // Reminder due within a few days: the bell rings now and then.
    animation: ringing ? `${wiggle} 3s ease-in-out infinite` : 'none',
  },
}));

export const Actions = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(1),
  right: theme.spacing(1),
  display: 'flex',
  zIndex: 1,
  opacity: 0.55,
  transition: 'opacity .2s',
  [theme.breakpoints.down('md')]: { opacity: 1 },
}));

export const ActionButton = styled(IconButton, { shouldForwardProp: forward })<{
  bouncing?: boolean;
}>(({ theme, bouncing }) => ({
  color: theme.palette.text.primary,
  '&:hover': { backgroundColor: alpha(theme.palette.background.paper, 0.7) },
  '& svg': { animation: bouncing ? `${bounce} .45s ease` : 'none' },
}));

/** Corner slot for the animated sticker; the wrapper hops, the sticker idles. */
export const StickerSpot = styled('span')(({ theme }) => ({
  position: 'absolute',
  right: theme.spacing(1.5),
  bottom: theme.spacing(1.25),
  pointerEvents: 'none',
  ...reducedMotion,
}));
