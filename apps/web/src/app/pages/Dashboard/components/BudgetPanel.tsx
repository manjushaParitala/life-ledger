import { useMemo } from 'react';
import { format } from 'date-fns';
import { keyframes, styled, useTheme } from '@mui/material/styles';
import SavingsRounded from '@mui/icons-material/SavingsRounded';
import { reducedMotion } from '@life-ledger/ui';
import { formatCurrency } from '@life-ledger/shared-utils';
import type { ExpenseCategory } from '@life-ledger/shared-types';
import { DASHBOARD_PAGE_TEXT, EXPENSE_CATEGORY_META } from '../../../constants';
import { ROUTES } from '../../../constants/navigation';
import { useExpenses } from '../../../hooks/useExpenses';
import { useBudget } from '../../../hooks/useBudget';
import { useCountUp } from '../../../hooks/useCountUp';
import { Muted, staggered } from '../styles';
import { Panel } from './Panel';

const SIZE = 132;
const STROKE = 14;
const R = (SIZE - STROKE) / 2;
const CIRC = 2 * Math.PI * R;
const TOP_CATEGORIES = 3;

const draw = keyframes`from { stroke-dashoffset: ${CIRC}; }`;

const Body = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(3),
  flexWrap: 'wrap',
}));
const Ring = styled('div')({ position: 'relative', width: SIZE, height: SIZE });
const Arc = styled('circle')({
  transition: 'stroke-dashoffset .8s ease',
  animation: `${draw} 1.1s cubic-bezier(.3,.7,.3,1) .2s both`,
  ...reducedMotion,
});
const Center = styled('div')({
  position: 'absolute',
  inset: 0,
  display: 'grid',
  placeContent: 'center',
  textAlign: 'center',
});
const Pct = styled('span')({
  fontSize: 26,
  fontWeight: 800,
  fontVariantNumeric: 'tabular-nums',
});
const Small = styled('span')(({ theme }) => ({
  fontSize: 12,
  color: theme.palette.text.secondary,
}));
const Cats = styled('div')(({ theme }) => ({
  flex: '1 1 180px',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.25),
}));
const CatRow = styled('div')({ display: 'grid', gap: 4 });
const CatLine = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: 13,
  fontWeight: 600,
});
const Track = styled('div')(({ theme }) => ({
  height: 6,
  borderRadius: 999,
  backgroundColor: theme.palette.action.hover,
  overflow: 'hidden',
}));
const grow = keyframes`from { transform: scaleX(0); }`;
const Fill = styled('div', {
  shouldForwardProp: (p) => !['pct', 'tone', 'delayMs'].includes(p as string),
})<{ pct: number; tone: string; delayMs: number }>(
  ({ pct, tone, delayMs }) => ({
    height: '100%',
    width: `${pct}%`,
    borderRadius: 999,
    backgroundColor: tone,
    transformOrigin: 'left',
    animation: `${grow} .7s ease-out ${delayMs}ms both`,
    ...reducedMotion,
  }),
);

/** This month's spending against the budget, plus the biggest categories. */
export function BudgetPanel({ index }: Readonly<{ index: number }>) {
  const theme = useTheme();
  const month = format(new Date(), 'yyyy-MM');
  const { expenses } = useExpenses(month);
  const { budget } = useBudget(month);
  const T = DASHBOARD_PAGE_TEXT.budget;

  const total = expenses.reduce((t, e) => t + e.amount, 0);
  const shown = useCountUp(total, 900, 150);
  const usedPct = budget ? Math.round((total / budget) * 100) : null;
  const over = usedPct !== null && usedPct > 100;
  let tone = theme.palette.pastel.mint;
  if (over) tone = theme.palette.pastel.rose;
  else if (usedPct !== null && usedPct >= 80) tone = theme.palette.pastel.peach;
  const ringPct = Math.min(usedPct ?? 0, 100);

  const top = useMemo(() => {
    const sums = new Map<ExpenseCategory, number>();
    for (const e of expenses)
      sums.set(e.category, (sums.get(e.category) ?? 0) + e.amount);
    return [...sums.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, TOP_CATEGORIES);
  }, [expenses]);

  let summary: string = T.noBudget;
  if (budget !== null)
    summary = over ? T.over(budget - total) : T.left(budget - total);

  return (
    <Panel
      title={T.title(format(new Date(), 'MMMM'))}
      icon={<SavingsRounded />}
      tint="mintSoft"
      to={ROUTES.expenses}
      index={index}
    >
      <Body>
        <Ring role="img" aria-label={T.ringAria(usedPct)}>
          <svg
            width={SIZE}
            height={SIZE}
            style={{ transform: 'rotate(-90deg)' }}
          >
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={R}
              fill="none"
              stroke={theme.palette.action.hover}
              strokeWidth={STROKE}
            />
            <Arc
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={R}
              fill="none"
              stroke={tone}
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - ringPct / 100)}
            />
          </svg>
          <Center>
            <Pct>{usedPct === null ? '–' : `${usedPct}%`}</Pct>
            <Small>{T.used}</Small>
          </Center>
        </Ring>
        <Cats>
          <div>
            <Pct as="div" style={{ fontSize: 22 }}>
              {formatCurrency(Math.round(shown))}
            </Pct>
            <Muted>{summary}</Muted>
          </div>
          {top.length === 0 && <Muted>{T.empty}</Muted>}
          {top.map(([cat, amount], i) => {
            const meta = EXPENSE_CATEGORY_META[cat];
            return (
              <CatRow key={cat} sx={staggered(i)}>
                <CatLine>
                  <span>{meta.label}</span>
                  <span>{formatCurrency(Math.round(amount))}</span>
                </CatLine>
                <Track>
                  <Fill
                    pct={(amount / total) * 100}
                    tone={theme.palette.pastel[meta.color]}
                    delayMs={400 + i * 120}
                  />
                </Track>
              </CatRow>
            );
          })}
        </Cats>
      </Body>
    </Panel>
  );
}
