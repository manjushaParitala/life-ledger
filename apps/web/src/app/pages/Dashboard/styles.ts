import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const Page = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(4),
}));

export const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: 20,
  fontWeight: 700,
  marginBottom: theme.spacing(2),
}));

export const CardGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(2),
  gridTemplateColumns: '1fr',
  [theme.breakpoints.up('sm')]: { gridTemplateColumns: 'repeat(2, 1fr)' },
  [theme.breakpoints.up('lg')]: { gridTemplateColumns: 'repeat(4, 1fr)' },
}));
