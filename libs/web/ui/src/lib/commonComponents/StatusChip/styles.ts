import { Chip } from '@mui/material';
import { styled, type Theme } from '@mui/material/styles';
import type { DueStatus } from '@life-ledger/shared-utils';

/** Status -> [accent, soft background]. Used by chips and card strips. */
export const statusColors = (theme: Theme, status: DueStatus) => {
  const p = theme.palette.pastel;
  const map: Record<DueStatus, [string, string]> = {
    overdue: [p.rose, p.roseSoft],
    today: [p.peach, p.peachSoft],
    soon: [p.peach, p.peachSoft],
    upcoming: [p.mint, p.mintSoft],
  };
  return map[status];
};

export const StyledChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'status',
})<{ status: DueStatus }>(({ theme, status }) => ({
  backgroundColor: statusColors(theme, status)[1],
  color: theme.palette.pastel.ink,
}));
