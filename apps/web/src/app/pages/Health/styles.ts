import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const When = styled(Typography)({
  fontWeight: 800,
  fontSize: 14,
  textAlign: 'right',
});

export const TimeChips = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  gap: theme.spacing(0.5),
}));

export const TimeChip = styled('span')(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  padding: theme.spacing(0.25, 1),
  borderRadius: 999,
  backgroundColor: theme.palette.pastel.skySoft,
  color: theme.palette.pastel.ink,
}));

export const Columns = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(4),
  gridTemplateColumns: '1fr',
  [theme.breakpoints.up('lg')]: { gridTemplateColumns: '1fr 1fr' },
}));
