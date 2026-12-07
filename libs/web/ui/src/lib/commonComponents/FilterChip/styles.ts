import { Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import { radius } from '../../utils/radius';

export const StyledChip = styled(Chip, {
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

export const ChipRow = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));
