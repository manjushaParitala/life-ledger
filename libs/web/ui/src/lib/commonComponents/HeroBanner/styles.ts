import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { radius } from '../../utils/radius';

export const Banner = styled('section')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(3),
  padding: theme.spacing(3),
  borderRadius: radius(theme, 1.5),
  backgroundColor: theme.palette.pastel.lavenderSoft,
  [theme.breakpoints.up('md')]: { padding: theme.spacing(4) },
}));

export const Text = styled('div')({ flexGrow: 1 });

export const Heading = styled(Typography)({ fontSize: 32, fontWeight: 800 });

export const Subtitle = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(1),
  color: theme.palette.text.secondary,
}));

export const Illustration = styled('div')(({ theme }) => ({
  display: 'none',
  [theme.breakpoints.up('sm')]: { display: 'block' },
}));
