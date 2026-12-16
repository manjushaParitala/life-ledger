import { Button, IconButton, Popover, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import {
  popIn,
  radius,
  reducedMotion,
  riseIn,
  wiggle,
  type PastelColor,
} from '@life-ledger/ui';

export const BellButton = styled(IconButton, {
  shouldForwardProp: (p) => p !== 'ringing',
})<{ ringing: boolean }>(({ theme, ringing }) => ({
  backgroundColor: theme.palette.background.paper,
  // A small, crisp count: ringed in white so it lifts off the bell.
  '& .MuiBadge-badge': {
    height: 18,
    minWidth: 18,
    padding: '0 5px',
    fontSize: 11,
    fontWeight: 800,
    color: theme.palette.common.white,
    backgroundColor: theme.palette.primary.main,
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    transform: 'scale(1) translate(30%, -30%)',
  },
  '& > .MuiBadge-root > svg': {
    transformOrigin: 'top center',
    // Only rings while there is something you haven't seen.
    animation: ringing ? `${wiggle} 4s ease-in-out infinite` : 'none',
  },
  ...reducedMotion,
}));

export const Panel = styled(Popover)(({ theme }) => ({
  '& .MuiPopover-paper': {
    width: 360,
    maxWidth: 'calc(100vw - 24px)',
    marginTop: theme.spacing(1),
    padding: theme.spacing(2),
    borderRadius: radius(theme, 1.25),
    boxShadow: `0 16px 40px ${alpha(theme.palette.pastel.lavender, 0.25)}`,
  },
}));

export const PanelHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1),
}));

export const PanelTitle = styled(Typography)({ fontSize: 18, fontWeight: 800 });

export const PanelSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: 12,
  color: theme.palette.text.secondary,
}));

export const MarkSeenButton = styled(Button)(({ theme }) => ({
  marginLeft: 'auto',
  flexShrink: 0,
  borderRadius: 999,
  fontSize: 12,
  padding: theme.spacing(0.25, 1.25),
}));

export const Scroll = styled('div')({
  maxHeight: 380,
  overflowY: 'auto',
  margin: '0 -8px',
  padding: '0 8px',
});

export const GroupLabel = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(1.5, 0, 0.75),
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: '.04em',
  textTransform: 'uppercase',
  color: theme.palette.text.secondary,
}));

export const Item = styled('button', {
  shouldForwardProp: (p) => p !== 'index',
})<{ index: number }>(({ theme, index }) => ({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.25),
  padding: theme.spacing(1, 1.25),
  marginBottom: theme.spacing(0.5),
  textAlign: 'left',
  font: 'inherit',
  color: 'inherit',
  cursor: 'pointer',
  border: 'none',
  borderRadius: radius(theme, 0.75),
  backgroundColor: 'transparent',
  transition: 'background-color .2s, transform .2s',
  animation: `${riseIn} .3s ease-out ${Math.min(index, 8) * 40}ms both`,
  '&:hover, &:focus-visible': {
    backgroundColor: theme.palette.primary.light,
    transform: 'translateX(3px)',
    outline: 'none',
  },
  ...reducedMotion,
}));

export const ItemIcon = styled('span', {
  shouldForwardProp: (p) => p !== 'tint',
})<{ tint: PastelColor }>(({ theme, tint }) => ({
  display: 'grid',
  placeItems: 'center',
  width: 34,
  height: 34,
  flexShrink: 0,
  borderRadius: 10,
  backgroundColor: theme.palette.pastel[tint],
  color: theme.palette.pastel.ink,
  '& svg': { fontSize: 18 },
}));

export const ItemText = styled('span')({ flexGrow: 1, minWidth: 0 });

export const ItemTitle = styled('span')({
  display: 'block',
  fontWeight: 700,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const ItemMeta = styled('span')(({ theme }) => ({
  display: 'block',
  fontSize: 12,
  color: theme.palette.text.secondary,
}));

/** Dot marking an alert you haven't seen yet. */
export const NewDot = styled('span')(({ theme }) => ({
  width: 8,
  height: 8,
  flexShrink: 0,
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.main,
  animation: `${popIn} .3s ease-out`,
  ...reducedMotion,
}));

export const Empty = styled('div')(({ theme }) => ({
  display: 'grid',
  justifyItems: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(2, 1, 1),
  textAlign: 'center',
}));

export const EmptyTitle = styled(Typography)({ fontWeight: 800 });

export const EmptyMessage = styled(Typography)(({ theme }) => ({
  fontSize: 13,
  color: theme.palette.text.secondary,
}));

export const SeeAll = styled(Button)(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(1),
  borderRadius: 999,
}));
