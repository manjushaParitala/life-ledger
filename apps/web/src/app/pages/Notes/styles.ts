import { Button, Chip, IconButton, InputBase, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { heartbeat, radius, reducedMotion, riseIn } from '@life-ledger/ui';

export const Page = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
}));

export const Header = styled('header')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
  animation: `${riseIn} .4s ease-out`,
  ...reducedMotion,
}));

export const Heading = styled(Typography)({ fontSize: 32, fontWeight: 800 });

export const Subtitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

export const NewButton = styled(Button, {
  shouldForwardProp: (p) => p !== 'beckon',
})<{ beckon?: boolean }>(({ theme, beckon }) => ({
  // Nudge the user towards their first note.
  animation: beckon ? `${heartbeat} 1.8s ease-in-out infinite` : 'none',
  borderRadius: 999,
  padding: theme.spacing(1.25, 2.5),
  transition: 'transform .2s cubic-bezier(.2,.9,.3,1.4), box-shadow .2s',
  boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.35)}`,
  '&:hover': { transform: 'translateY(-2px) scale(1.03)' },
  '& .MuiButton-startIcon': { transition: 'transform .3s ease' },
  '&:hover .MuiButton-startIcon': { transform: 'rotate(90deg)' },
}));

export const Toolbar = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: theme.spacing(1.5),
}));

/** A form, so Enter and the icon button both submit the search. */
export const SearchBox = styled('form')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  flex: '1 1 260px',
  maxWidth: 420,
  padding: theme.spacing(0.5, 0.5, 0.5, 2.25),
  borderRadius: 999,
  backgroundColor: theme.palette.background.paper,
  border: `1.5px solid ${theme.palette.pastel.lavenderSoft}`,
  color: theme.palette.text.secondary,
  transition: 'border-color .2s, box-shadow .2s',
  '&:focus-within': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

export const SearchInput = styled(InputBase)({ flex: 1 });

export const SearchButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.primary.main,
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  transition: 'background-color .2s, color .2s',
  '&:hover': {
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.primary.main,
  },
}));

export const FilterChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active: boolean }>(({ theme, active }) => ({
  borderRadius: radius(theme, 0.75),
  backgroundColor: active
    ? theme.palette.pastel.lavender
    : theme.palette.background.paper,
  color: theme.palette.pastel.ink,
  transition: 'background-color .2s, transform .2s',
  '&:hover': {
    backgroundColor: active
      ? theme.palette.pastel.lavender
      : theme.palette.pastel.lavenderSoft,
    transform: 'translateY(-1px)',
  },
}));

/** Filters stay on one line; on a narrow screen the row scrolls sideways. */
export const ChipRow = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(1),
  flexWrap: 'nowrap',
  overflowX: 'auto',
  padding: 4, // room for outlines and shadows
  scrollbarWidth: 'none',
  '& > *': { flexShrink: 0 },
}));

/** CSS-columns masonry: notes of different heights pack like a pinboard. */
export const Board = styled('div')(({ theme }) => ({
  columnGap: theme.spacing(2),
  columnCount: 1,
  paddingTop: theme.spacing(1),
  [theme.breakpoints.up('sm')]: { columnCount: 2 },
  [theme.breakpoints.up('lg')]: { columnCount: 3 },
  [theme.breakpoints.up('xl')]: { columnCount: 4 },
}));
