import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const Wrapper = styled('section')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
}));

export const TitleRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
}));

export const Title = styled(Typography)({ fontSize: 20, fontWeight: 700 });

/** Vertical list of RowCards. */
export const Stack = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.25),
}));

/** Responsive card grid. */
export const Grid = styled('div', {
  shouldForwardProp: (p) => p !== 'min',
})<{ min?: number }>(({ theme, min = 240 }) => ({
  display: 'grid',
  gap: theme.spacing(2),
  gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`,
}));
