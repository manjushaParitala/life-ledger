import { Card, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import type { DueStatus } from '@life-ledger/shared-utils';
import { riseIn } from '../../styles/Theme/animations';
import { statusColors } from '../StatusChip/styles';

export const CardRoot = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'delayMs',
})<{ delayMs: number }>(({ delayMs }) => ({
  opacity: 0,
  animation: `${riseIn} .45s ease-out ${delayMs}ms forwards`,
  transition: 'transform .2s',
  '&:hover': { transform: 'translateY(-4px)' },
}));

export const AccentStrip = styled('div', {
  shouldForwardProp: (prop) => prop !== 'status',
})<{ status: DueStatus }>(({ theme, status }) => ({
  height: 6,
  backgroundColor: statusColors(theme, status)[0],
}));

export const Body = styled('div')(({ theme }) => ({
  padding: theme.spacing(2, 2.5, 2.5),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(0.5),
}));

export const Category = styled(Typography)(({ theme }) => ({
  fontSize: 12,
  color: theme.palette.text.secondary,
}));

export const Title = styled(Typography)({ fontWeight: 800 });

export const Meta = styled(Typography)(({ theme }) => ({
  fontSize: 14,
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(1),
}));
