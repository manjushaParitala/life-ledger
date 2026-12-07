import { alpha, styled } from '@mui/material/styles';
import { bounce } from '../../styles/Theme/animations';

/** Rounded toolbar button; `active` = selected/on state. */
export const Pill = styled('button', {
  shouldForwardProp: (p) => p !== 'active',
})<{ active: boolean }>(({ theme, active }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(0.75),
  height: 34,
  padding: theme.spacing(0, 1.5),
  cursor: 'pointer',
  font: 'inherit',
  fontSize: 13.5,
  fontWeight: 700,
  whiteSpace: 'nowrap',
  borderRadius: 999,
  border: 'none',
  color: theme.palette.pastel.ink,
  backgroundColor: active
    ? theme.palette.background.paper
    : alpha(theme.palette.background.paper, 0.55),
  boxShadow: active ? `inset 0 0 0 2px ${theme.palette.pastel.ink}` : 'none',
  transition: 'background-color .2s, box-shadow .2s, transform .2s',
  '&:hover': {
    backgroundColor: theme.palette.background.paper,
    transform: 'translateY(-1px)',
  },
  '& > svg': {
    fontSize: 18,
    animation: active ? `${bounce} .45s ease` : 'none',
  },
  '&:focus-visible': {
    outline: `2px solid ${alpha(theme.palette.pastel.ink, 0.5)}`,
    outlineOffset: 2,
  },
}));

/** Small x inside a pill, e.g. to clear a value. */
export const PillClear = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  marginRight: theme.spacing(-0.5),
  borderRadius: '50%',
  '& svg': { fontSize: 16 },
  '&:hover': { backgroundColor: theme.palette.pastel.roseSoft },
}));
