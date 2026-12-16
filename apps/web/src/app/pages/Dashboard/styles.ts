import { Button, Typography } from '@mui/material';
import { alpha, keyframes, styled } from '@mui/material/styles';
import {
  heartbeat,
  popIn,
  reducedMotion,
  riseIn,
  type PastelColor,
} from '@life-ledger/ui';

/** Count badge in a panel title: pops in, then gives one gentle beat. */
export const CountBadge = styled('span')(({ theme }) => ({
  minWidth: 24,
  height: 24,
  padding: theme.spacing(0, 0.75),
  display: 'inline-grid',
  placeItems: 'center',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 800,
  color: theme.palette.primary.contrastText,
  backgroundColor: theme.palette.primary.main,
  animation: `${popIn} .4s ease-out .3s both, ${heartbeat} 1.4s ease-in-out .9s 1`,
  ...reducedMotion,
}));

/** Quick-add pill on the hero banner. */
export const QuickAdd = styled(Button)(({ theme }) => ({
  borderRadius: 999,
  padding: theme.spacing(0.75, 2),
  fontWeight: 700,
  color: theme.palette.text.primary,
  backgroundColor: alpha(theme.palette.background.paper, 0.75),
  backdropFilter: 'blur(6px)',
  transition: 'transform .2s cubic-bezier(.2,.9,.3,1.4), background-color .2s',
  '&:hover': {
    backgroundColor: theme.palette.background.paper,
    transform: 'translateY(-2px)',
  },
  '& .MuiButton-startIcon': { transition: 'transform .3s ease' },
  '&:hover .MuiButton-startIcon': { transform: 'rotate(90deg)' },
  ...reducedMotion,
}));

/** Two-column board of panels; one column on small screens. */
export const Board = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(2.5),
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  // Side-by-side panels share a height, so each row of cards lines up.
  alignItems: 'stretch',
  [theme.breakpoints.down('md')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
}));

/** Rows a list panel shows before "+N more". */
export const PANEL_ROWS = 5;

export const PanelRoot = styled('section', {
  shouldForwardProp: (p) => p !== 'delayMs',
})<{ delayMs: number }>(({ theme, delayMs }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  // Let long rows shrink and ellipsis instead of pushing past the card.
  minWidth: 0,
  padding: theme.spacing(2.5),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  boxShadow: `0 6px 20px ${alpha(theme.palette.pastel.ink, 0.06)}`,
  animation: `${riseIn} .5s ease-out ${delayMs}ms both`,
  ...reducedMotion,
}));

export const PanelHead = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.25),
}));

export const PanelIcon = styled('span', {
  shouldForwardProp: (p) => p !== 'tint',
})<{ tint: PastelColor }>(({ theme, tint }) => ({
  width: 34,
  height: 34,
  display: 'grid',
  placeItems: 'center',
  borderRadius: 10,
  backgroundColor: theme.palette.pastel[tint],
  color: theme.palette.pastel.ink,
  '& svg': { fontSize: 20 },
}));

export const PanelTitle = styled(Typography)({
  fontSize: 17,
  fontWeight: 700,
  flexGrow: 1,
});

export const ViewAll = styled(Button)(({ theme }) => ({
  borderRadius: 999,
  padding: theme.spacing(0.25, 1.25),
  minWidth: 0,
  fontSize: 13,
  fontWeight: 700,
  '& .MuiButton-endIcon': { transition: 'transform .2s ease', marginLeft: 2 },
  '&:hover .MuiButton-endIcon': { transform: 'translateX(3px)' },
}));

export const Muted = styled(Typography)(({ theme }) => ({
  fontSize: 14,
  color: theme.palette.text.secondary,
}));

/** Panel row that slides in, staggered by its position. */
const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-10px); }
  to   { opacity: 1; transform: none; }
`;
export const staggered = (index: number) => ({
  animation: `${slideIn} .35s ease-out ${200 + index * 60}ms both`,
  ...reducedMotion,
});

/** "+N more" / "Show less" toggle under a panel list. */
export const MoreButton = styled(Button)(({ theme }) => ({
  alignSelf: 'center',
  // Sits at the card's foot even when its neighbour makes it taller.
  marginTop: 'auto',
  borderRadius: 999,
  padding: theme.spacing(0.5, 2),
  fontWeight: 700,
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.18) },
}));
