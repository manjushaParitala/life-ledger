import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { riseIn } from '../../styles/Theme/animations';

export const Wrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(10, 2),
  textAlign: 'center',
  animation: `${riseIn} .5s ease-out`,
}));

export const Title = styled(Typography)({ fontSize: 24, fontWeight: 800 });

export const Message = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  maxWidth: 420,
}));
