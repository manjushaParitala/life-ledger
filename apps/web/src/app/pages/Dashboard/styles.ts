import { styled } from '@mui/material/styles';
import { heartbeat, popIn, reducedMotion } from '@life-ledger/ui';

/** Count beside "Due soon": pops in, then gives one gentle beat. */
export const CountBadge = styled('span')(({ theme }) => ({
  minWidth: 28,
  height: 28,
  padding: theme.spacing(0, 1),
  display: 'inline-grid',
  placeItems: 'center',
  borderRadius: 999,
  fontSize: 14,
  fontWeight: 800,
  color: theme.palette.primary.contrastText,
  backgroundColor: theme.palette.primary.main,
  animation: `${popIn} .4s ease-out .3s both, ${heartbeat} 1.4s ease-in-out .9s 1`,
  ...reducedMotion,
}));

/** Keeps the count badge and "Show all" together on the right of the title. */
export const AsideRow = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
}));
