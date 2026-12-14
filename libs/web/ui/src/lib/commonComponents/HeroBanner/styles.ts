import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { radius } from '../../utils/radius';
import {
  drift,
  reducedMotion,
  riseIn,
  twinkle,
} from '../../styles/Theme/animations';

const STAR =
  'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)';

/** Soft round blob that wanders slowly behind the banner content. */
const blob = (color: string, size: number, seconds: number) => ({
  content: '""',
  position: 'absolute' as const,
  width: size,
  height: size,
  borderRadius: '50%',
  backgroundColor: color,
  opacity: 0.7,
  pointerEvents: 'none' as const,
  animation: `${drift} ${seconds}s ease-in-out infinite`,
});

export const Banner = styled('section')(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  isolation: 'isolate',
  '&::before': {
    ...blob(theme.palette.pastel.peachSoft, 180, 14),
    top: -60,
    right: '18%',
    zIndex: -1,
  },
  '&::after': {
    ...blob(theme.palette.pastel.mintSoft, 140, 18),
    bottom: -70,
    left: '30%',
    zIndex: -1,
  },
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(3),
  padding: theme.spacing(3),
  borderRadius: radius(theme, 1.5),
  backgroundColor: theme.palette.pastel.lavenderSoft,
  [theme.breakpoints.up('md')]: { padding: theme.spacing(4) },
  // Blobs hold still when motion is reduced.
  '@media (prefers-reduced-motion: reduce)': {
    '&::before, &::after': { animation: 'none' },
  },
}));

export const Text = styled('div')({ flexGrow: 1 });

export const Heading = styled(Typography)({
  fontSize: 32,
  fontWeight: 800,
  animation: `${riseIn} .5s ease-out both`,
  ...reducedMotion,
});

export const Subtitle = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(1),
  color: theme.palette.text.secondary,
  animation: `${riseIn} .5s ease-out .15s both`,
  ...reducedMotion,
}));

/** Mascot spot, with two stars twinkling beside it. */
export const Illustration = styled('div')(({ theme }) => ({
  position: 'relative',
  display: 'none',
  [theme.breakpoints.up('sm')]: { display: 'block' },
  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    clipPath: STAR,
    pointerEvents: 'none',
    animation: `${twinkle} 2.4s ease-in-out infinite`,
  },
  '&::before': {
    top: 4,
    left: -10,
    width: 14,
    height: 14,
    backgroundColor: theme.palette.pastel.butter,
  },
  '&::after': {
    bottom: 22,
    right: -6,
    width: 10,
    height: 10,
    backgroundColor: theme.palette.pastel.peach,
    animationDelay: '1.2s',
  },
  '@media (prefers-reduced-motion: reduce)': {
    '&::before, &::after': { animation: 'none' },
  },
}));

export const Actions = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
  position: 'relative',
}));
