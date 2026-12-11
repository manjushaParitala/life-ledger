import { Typography } from '@mui/material';
import { alpha, keyframes, styled } from '@mui/material/styles';
import { hop, reducedMotion, riseIn, type PastelColor } from '@life-ledger/ui';

const grow = keyframes`from { transform: scaleX(0); }`;

export const Bar = styled('div')(({ theme }) => ({
  display: 'flex',
  height: 22,
  borderRadius: 999,
  overflow: 'hidden',
  backgroundColor: theme.palette.background.paper,
  boxShadow: `inset 0 0 0 1px ${alpha(theme.palette.pastel.lavender, 0.2)}`,
}));

/** One category's slice; grows in from the left, one after another. */
export const Segment = styled('div', {
  shouldForwardProp: (p) => !['color', 'pct', 'delayMs'].includes(p as string),
})<{ color: PastelColor; pct: number; delayMs: number }>(
  ({ theme, color, pct, delayMs }) => ({
    width: `${pct}%`,
    backgroundColor: theme.palette.pastel[color],
    transformOrigin: 'left',
    animation: `${grow} .6s cubic-bezier(.2,.9,.3,1) ${delayMs}ms both`,
    ...reducedMotion,
  }),
);

export const Legend = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(1),
  gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
  marginTop: theme.spacing(1.5),
}));

export const LegendItem = styled('div', {
  shouldForwardProp: (p) => p !== 'delayMs',
})<{ delayMs: number }>(({ theme, delayMs }) => ({
  animation: `${riseIn} .35s ease-out ${delayMs}ms both`,
  transition: 'transform .2s',
  '&:hover': { transform: 'translateY(-2px)' },
  '&:hover .legend-dot': { animation: `${hop} .5s ease` },
  ...reducedMotion,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1, 1.5),
  borderRadius: 12,
  backgroundColor: theme.palette.background.paper,
}));

export const Dot = styled('span', { shouldForwardProp: (p) => p !== 'color' })<{
  color: PastelColor;
}>(({ theme, color }) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  flexShrink: 0,
  backgroundColor: theme.palette.pastel[color],
}));

export const LegendLabel = styled(Typography)({
  flexGrow: 1,
  fontSize: 14,
  fontWeight: 600,
});

export const LegendValue = styled(Typography)({
  fontSize: 14,
  fontWeight: 800,
});

export const Amount = styled(Typography)({ fontWeight: 800 });

export const MonthSwitcher = styled('div')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.5),
  borderRadius: 999,
  backgroundColor: theme.palette.background.paper,
  boxShadow: `0 4px 14px ${alpha(theme.palette.pastel.lavender, 0.12)}`,
}));

export const MonthLabel = styled(Typography)({
  minWidth: 130,
  textAlign: 'center',
  fontWeight: 800,
});

export const HeaderActions = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: theme.spacing(1.5),
}));

export const DayGroup = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
}));

export const DayHeading = styled('div')(({ theme }) => ({
  animation: `${riseIn} .35s ease-out both`,
  ...reducedMotion,
  display: 'flex',
  justifyContent: 'space-between',
  padding: theme.spacing(0, 0.5),
  fontSize: 13,
  fontWeight: 700,
  color: theme.palette.text.secondary,
}));

export const Groups = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2.5),
}));
