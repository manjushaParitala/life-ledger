import { keyframes, styled, type Theme } from '@mui/material/styles';
import { radius, reducedMotion } from '@life-ledger/ui';

export type Tone = 'saved' | 'over' | 'none';

const toneColor = (theme: Theme, tone: Tone) => {
  if (tone === 'saved') return theme.palette.pastel.mint;
  if (tone === 'over') return theme.palette.pastel.rose;
  return theme.palette.action.hover;
};

const noTone = { shouldForwardProp: (p: PropertyKey) => p !== 'tone' };

export const Totals = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

export const Total = styled(
  'div',
  noTone,
)<{ tone: Tone }>(({ theme, tone }) => ({
  padding: theme.spacing(1.25, 1.5),
  borderRadius: radius(theme, 1),
  backgroundColor: theme.palette.background.paper,
  borderLeft: `4px solid ${toneColor(theme, tone)}`,
  '& strong': {
    display: 'block',
    fontSize: 18,
    fontWeight: 800,
    fontVariantNumeric: 'tabular-nums',
  },
  '& span': { fontSize: 12, color: theme.palette.text.secondary },
}));

const CHART_HEIGHT = 150;

export const Chart = styled('div')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'stretch',
  gap: 6,
  height: CHART_HEIGHT,
  padding: theme.spacing(1.5, 1.5, 0),
  borderRadius: radius(theme, 1),
  backgroundColor: theme.palette.background.paper,
  overflowX: 'auto',
  // The zero line: saved grows up from it, overspent hangs below it.
  '&::before': {
    content: '""',
    position: 'absolute',
    left: 12,
    right: 12,
    top: `calc(12px + (${CHART_HEIGHT}px - 12px - 22px) / 2)`,
    borderTop: `1px dashed ${theme.palette.divider}`,
  },
}));

export const Column = styled('button')(({ theme }) => ({
  flex: '1 0 22px',
  maxWidth: 44,
  display: 'grid',
  gridTemplateRows: '1fr 1fr 22px',
  padding: 0,
  border: 0,
  background: 'none',
  cursor: 'default',
  font: 'inherit',
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    borderRadius: 6,
  },
}));

const growUp = keyframes`from { transform: scaleY(0); }`;

export const Bar = styled('div', {
  shouldForwardProp: (p) => !['tone', 'pct', 'delayMs'].includes(p as string),
})<{ tone: Tone; pct: number; delayMs: number }>(
  ({ theme, tone, pct, delayMs }) => ({
    flex: 1,
    alignSelf: tone === 'over' ? 'start' : 'end',
    height: `${Math.max(pct, 3)}%`,
    margin: '0 2px',
    borderRadius: tone === 'over' ? '0 0 6px 6px' : '6px 6px 0 0',
    backgroundColor: toneColor(theme, tone),
    transformOrigin: tone === 'over' ? 'top' : 'bottom',
    animation: `${growUp} .6s cubic-bezier(.3,.7,.3,1) ${delayMs}ms both`,
    ...reducedMotion,
  }),
);

export const ColumnLabel = styled('span')(({ theme }) => ({
  alignSelf: 'center',
  fontSize: 11,
  color: theme.palette.text.secondary,
  textAlign: 'center',
}));

export const Rows = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: theme.spacing(2, 0, 0),
  padding: 0,
  display: 'grid',
  gap: theme.spacing(0.75),
  maxHeight: 280,
  overflowY: 'auto',
}));

export const Row = styled('li')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(1, 1.5),
  borderRadius: radius(theme, 0.75),
  backgroundColor: theme.palette.background.paper,
}));

export const RowText = styled('div')(({ theme }) => ({
  flexGrow: 1,
  minWidth: 0,
  '& strong': { fontSize: 14, fontWeight: 700 },
  '& small': {
    display: 'block',
    fontSize: 12,
    color: theme.palette.text.secondary,
  },
}));

export const SoFar = styled('em')(({ theme }) => ({
  marginLeft: theme.spacing(0.75),
  fontSize: 11,
  fontStyle: 'normal',
  fontWeight: 600,
  color: theme.palette.text.secondary,
}));

export const Amount = styled(
  'span',
  noTone,
)<{ tone: Tone }>(({ theme, tone }) => ({
  padding: theme.spacing(0.25, 1),
  borderRadius: 999,
  fontSize: 13,
  fontWeight: 700,
  fontVariantNumeric: 'tabular-nums',
  whiteSpace: 'nowrap',
  color: theme.palette.pastel.ink,
  backgroundColor: toneColor(theme, tone),
}));

export const Message = styled('p')(({ theme }) => ({
  margin: theme.spacing(2, 0),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));
