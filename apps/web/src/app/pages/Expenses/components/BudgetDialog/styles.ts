import { styled } from '@mui/material/styles';

export const Hint = styled('p')(({ theme }) => ({
  margin: theme.spacing(1, 0.5, 0),
  fontSize: 13,
  color: theme.palette.text.secondary,
}));

export const Options = styled('div')(({ theme }) => ({
  display: 'flex',
  marginTop: theme.spacing(2),
}));
