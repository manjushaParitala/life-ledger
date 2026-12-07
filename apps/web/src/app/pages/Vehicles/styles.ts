import { Card, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { float, popIn, reducedMotion } from '@life-ledger/ui';

export const VehicleGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(3),
  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
}));

export const VehicleCard = styled(Card, {
  shouldForwardProp: (p) => p !== 'delayMs',
})<{ delayMs: number }>(({ theme, delayMs }) => ({
  padding: theme.spacing(3),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  animation: `${popIn} .5s cubic-bezier(.2,.9,.3,1.2) ${delayMs}ms both`,
  ...reducedMotion,
}));

export const Head = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

/** Big icon bubble that gently floats, like Ledgie. */
export const Avatar = styled('span')(({ theme }) => ({
  display: 'flex',
  padding: theme.spacing(1.5),
  borderRadius: 20,
  backgroundColor: theme.palette.pastel.skySoft,
  color: theme.palette.pastel.ink,
  animation: `${float} 4s ease-in-out infinite`,
  '& svg': { fontSize: 36 },
  ...reducedMotion,
}));

export const Name = styled(Typography)({ fontSize: 20, fontWeight: 800 });

/** Indian-style number plate: white, black border, bold mono letters. */
export const Plate = styled('span')(({ theme }) => ({
  display: 'inline-block',
  marginTop: 4,
  padding: theme.spacing(0.25, 1),
  border: `2px solid ${theme.palette.pastel.ink}`,
  borderRadius: 6,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: 1,
  backgroundColor: theme.palette.background.paper,
}));

export const Odometer = styled(Typography)(({ theme }) => ({
  marginLeft: 'auto',
  textAlign: 'right',
  fontSize: 13,
  color: theme.palette.text.secondary,
  '& strong': {
    display: 'block',
    fontSize: 16,
    color: theme.palette.text.primary,
  },
}));

export const Renewal = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(1.25, 1.5),
  borderRadius: 14,
  backgroundColor: theme.palette.pastel.canvas,
  border: `1px solid ${alpha(theme.palette.pastel.lavender, 0.15)}`,
}));

export const RenewalText = styled('div')({ flexGrow: 1, minWidth: 0 });

export const RenewalLabel = styled(Typography)({
  fontWeight: 700,
  fontSize: 15,
});

export const RenewalMeta = styled(Typography)(({ theme }) => ({
  fontSize: 13,
  color: theme.palette.text.secondary,
}));
