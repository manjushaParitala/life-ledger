import { Button, Typography } from '@mui/material';
import { alpha, keyframes, styled } from '@mui/material/styles';
import {
  float,
  reducedMotion,
  riseIn,
  type PastelColor,
} from '@life-ledger/ui';

const ORBIT = 200;
const spin = keyframes`to { transform: rotate(360deg); }`;
const unspin = keyframes`to { transform: rotate(-360deg); }`;
const sweep = keyframes`
  from { background-position: 0 0, 0 0; }
  to   { background-position: 24px 24px, 24px 24px; }
`;
const tick = keyframes`
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.15); }
`;

/** Blueprint-style hero: soft tint with a slowly drifting grid. */
export const Hero = styled('section', {
  shouldForwardProp: (p) => p !== 'tint',
})<{ tint: PastelColor }>(({ theme, tint }) => {
  const line = alpha(theme.palette.pastel.ink, 0.07);
  return {
    position: 'relative',
    overflow: 'hidden',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    alignItems: 'center',
    gap: theme.spacing(4),
    padding: theme.spacing(5),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.pastel[tint],
    backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
    backgroundSize: '24px 24px',
    animation: `${riseIn} .5s ease-out both, ${sweep} 6s linear infinite`,
    [theme.breakpoints.down('md')]: {
      gridTemplateColumns: '1fr',
      justifyItems: 'center',
      textAlign: 'center',
      padding: theme.spacing(3),
    },
    ...reducedMotion,
  };
});

export const Chip = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(0.75),
  padding: theme.spacing(0.5, 1.5),
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: '.04em',
  textTransform: 'uppercase',
  backgroundColor: theme.palette.pastel.butterSoft,
  border: `1px solid ${theme.palette.pastel.butter}`,
  '& svg': { fontSize: 16, animation: `${tick} 1.6s ease-in-out infinite` },
  ...reducedMotion,
}));

export const Title = styled(Typography)(({ theme }) => ({
  fontSize: 32,
  fontWeight: 800,
  marginTop: theme.spacing(1.5),
  lineHeight: 1.2,
}));

export const Pitch = styled(Typography)(({ theme }) => ({
  fontSize: 16,
  marginTop: theme.spacing(1),
  maxWidth: 520,
  color: theme.palette.text.secondary,
}));

/** Mascot in the middle, tools circling it like a busy workshop. */
export const Stage = styled('div')({
  position: 'relative',
  width: ORBIT,
  height: ORBIT,
  display: 'grid',
  placeItems: 'center',
});

export const MascotWrap = styled('div')({
  animation: `${float} 3s ease-in-out infinite`,
  ...reducedMotion,
});

export const ModuleBadge = styled('span', {
  shouldForwardProp: (p) => p !== 'tint',
})<{ tint: PastelColor }>(({ theme, tint }) => ({
  position: 'absolute',
  right: 34,
  bottom: 34,
  width: 44,
  height: 44,
  display: 'grid',
  placeItems: 'center',
  borderRadius: 14,
  backgroundColor: theme.palette.background.paper,
  border: `3px solid ${theme.palette.pastel[tint]}`,
  boxShadow: theme.shadows[2],
}));

export const Orbit = styled('div')({
  position: 'absolute',
  inset: 0,
  animation: `${spin} 14s linear infinite`,
  ...reducedMotion,
});

/** One tool on the ring, kept upright while the ring turns. */
export const Tool = styled('span', {
  shouldForwardProp: (p) => p !== 'angle',
})<{ angle: number }>(({ theme, angle }) => ({
  position: 'absolute',
  left: '50%',
  top: '50%',
  width: 34,
  height: 34,
  margin: -17,
  transform: `rotate(${angle}deg) translate(${ORBIT / 2 - 14}px) rotate(${-angle}deg)`,
  '& > span': {
    width: '100%',
    height: '100%',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '50%',
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
    animation: `${unspin} 14s linear infinite`,
    ...reducedMotion,
  },
  '& svg': { fontSize: 18, color: theme.palette.text.secondary },
}));

export const SectionTitle = styled(Typography)({
  fontSize: 20,
  fontWeight: 700,
});

export const Features = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gap: theme.spacing(1.5),
  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
}));

export const Feature = styled('li', {
  shouldForwardProp: (p) => p !== 'delayMs',
})<{ delayMs: number }>(({ theme, delayMs }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  border: `1.5px dashed ${theme.palette.divider}`,
  fontSize: 14,
  fontWeight: 600,
  animation: `${riseIn} .45s ease-out ${delayMs}ms both`,
  '& svg': { color: theme.palette.primary.main, flexShrink: 0 },
  ...reducedMotion,
}));

export const Footer = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(2),
  color: theme.palette.text.secondary,
}));

export const BackButton = styled(Button)(({ theme }) => ({
  borderRadius: 999,
  padding: theme.spacing(1, 2.5),
  fontWeight: 700,
}));
