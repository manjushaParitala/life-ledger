import { Card, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { popIn, reducedMotion, type PastelColor } from '@life-ledger/ui';

export const DocCard = styled(Card, {
  shouldForwardProp: (p) => p !== 'delayMs',
})<{ delayMs: number }>(({ theme, delayMs }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  padding: theme.spacing(2.25),
  animation: `${popIn} .45s cubic-bezier(.2,.9,.3,1.2) ${delayMs}ms both`,
  transition: 'transform .2s, box-shadow .2s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 26px ${alpha(theme.palette.pastel.lavender, 0.22)}`,
  },
  ...reducedMotion,
}));

export const TopRow = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const KindTile = styled('span', {
  shouldForwardProp: (p) => p !== 'tint',
})<{ tint: PastelColor }>(({ theme, tint }) => ({
  display: 'flex',
  padding: theme.spacing(1.1),
  borderRadius: 14,
  backgroundColor: theme.palette.pastel[tint],
  color: theme.palette.pastel.ink,
}));

export const FileBadge = styled('span')(({ theme }) => ({
  fontSize: 11,
  fontWeight: 800,
  letterSpacing: 0.5,
  padding: theme.spacing(0.25, 0.75),
  borderRadius: 6,
  color: theme.palette.text.secondary,
  backgroundColor: theme.palette.pastel.canvas,
}));

export const Name = styled(Typography)({ fontWeight: 800, marginTop: 4 });

export const Meta = styled(Typography)(({ theme }) => ({
  fontSize: 13,
  color: theme.palette.text.secondary,
}));

export const Footer = styled('div')(({ theme }) => ({
  marginTop: theme.spacing(0.5),
}));
