import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { reducedMotion, riseIn } from '../../styles/Theme/animations';

export const Header = styled('header')(({ theme }) => ({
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

/** Standard vertical rhythm for a page. */
export const PageContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(4),
}));
