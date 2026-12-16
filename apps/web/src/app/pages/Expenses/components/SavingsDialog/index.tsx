import { Tooltip, Zoom } from '@mui/material';
import CloseRounded from '@mui/icons-material/CloseRounded';
import SavingsRounded from '@mui/icons-material/SavingsRounded';
import { format } from 'date-fns';
import { formatCurrency } from '@life-ledger/shared-utils';
import type { BudgetMonthSummary } from '@life-ledger/shared-types';
import { EXPENSES_TEXT } from '../../../../constants';
import { useBudgetHistory } from '../../../../hooks/useBudget';
import {
  CloseButton,
  ExpenseDialogRoot,
  Header,
  HeaderIcon,
  HeaderTitle,
} from '../ExpenseDialog/styles';
import {
  Amount,
  Bar,
  Chart,
  Column,
  ColumnLabel,
  Message,
  Row,
  RowText,
  Rows,
  SoFar,
  Total,
  Totals,
  type Tone,
} from './styles';

const T = EXPENSES_TEXT.history;

const monthDate = (key: string) => {
  const [y, m] = key.split('-').map(Number);
  return new Date(y, m - 1, 1);
};
const toneOf = (saved: number | null): Tone => {
  if (saved === null) return 'none';
  return saved >= 0 ? 'saved' : 'over';
};
const money = (n: number) => formatCurrency(Math.round(Math.abs(n)));

export interface SavingsDialogProps {
  open: boolean;
  /** The user's current month, 'YYYY-MM'. */
  current: string;
  onClose: () => void;
}

/** Every month's budget result: how much was saved, or how far over it went. */
export function SavingsDialog({
  open,
  current,
  onClose,
}: Readonly<SavingsDialogProps>) {
  return (
    <ExpenseDialogRoot
      open={open}
      onClose={onClose}
      tint="mintSoft"
      slots={{ transition: Zoom }}
      aria-labelledby="savings-dialog-title"
    >
      <Header>
        <HeaderIcon>
          <SavingsRounded fontSize="small" />
        </HeaderIcon>
        <HeaderTitle id="savings-dialog-title">{T.title}</HeaderTitle>
        <CloseButton
          size="small"
          aria-label={EXPENSES_TEXT.cancel}
          onClick={onClose}
        >
          <CloseRounded fontSize="small" />
        </CloseButton>
      </Header>
      {/* Mounted only while open, so each opening fetches fresh numbers. */}
      {open && <History current={current} />}
    </ExpenseDialogRoot>
  );
}

function History({ current }: Readonly<{ current: string }>) {
  const { data, isPending, isError } = useBudgetHistory(current);

  if (isPending) return <Message>…</Message>;
  if (isError) return <Message role="alert">{T.failed}</Message>;
  if (data.length === 0) return <Message>{T.empty}</Message>;

  let saved = 0;
  let over = 0;
  for (const m of data) {
    if (m.saved === null) continue;
    if (m.saved >= 0) saved += m.saved;
    else over -= m.saved;
  }
  const net = saved - over;

  return (
    <>
      <Totals>
        <Total tone="saved">
          <strong>{money(saved)}</strong>
          <span>{T.saved}</span>
        </Total>
        <Total tone="over">
          <strong>{money(over)}</strong>
          <span>{T.over}</span>
        </Total>
        <Total tone={toneOf(net)}>
          <strong>
            {net < 0 ? '-' : ''}
            {money(net)}
          </strong>
          <span>{T.net}</span>
        </Total>
      </Totals>

      <MonthChart months={data} />

      <Rows>
        {data.map((m) => (
          <MonthRow key={m.month} month={m} isCurrent={m.month === current} />
        ))}
      </Rows>
    </>
  );
}

/** Oldest on the left; bars scale to the biggest swing either way. */
function MonthChart({ months }: Readonly<{ months: BudgetMonthSummary[] }>) {
  const ordered = [...months].reverse();
  const peak = Math.max(1, ...ordered.map((m) => Math.abs(m.saved ?? 0)));

  return (
    <Chart role="img" aria-label={T.chartAria}>
      {ordered.map((m, i) => {
        const tone = toneOf(m.saved);
        const name = format(monthDate(m.month), 'MMMM yyyy');
        const tip =
          m.saved === null
            ? `${name}: ${T.noBudget}`
            : (m.saved >= 0 ? T.savedIn : T.overIn)(name, money(m.saved));
        const bar = (
          <Bar
            tone={tone}
            pct={(Math.abs(m.saved ?? 0) / peak) * 100}
            delayMs={i * 40}
          />
        );
        return (
          <Tooltip key={m.month} title={tip} arrow>
            <Column type="button" aria-label={tip}>
              <div style={{ display: 'flex' }}>{tone !== 'over' && bar}</div>
              <div style={{ display: 'flex' }}>{tone === 'over' && bar}</div>
              <ColumnLabel>{format(monthDate(m.month), 'MMM')}</ColumnLabel>
            </Column>
          </Tooltip>
        );
      })}
    </Chart>
  );
}

function MonthRow({
  month: m,
  isCurrent,
}: Readonly<{ month: BudgetMonthSummary; isCurrent: boolean }>) {
  const tone = toneOf(m.saved);
  let amount: string = T.noBudget;
  if (m.saved !== null) amount = `${m.saved < 0 ? '-' : '+'}${money(m.saved)}`;

  return (
    <Row>
      <RowText>
        <strong>{format(monthDate(m.month), 'MMMM yyyy')}</strong>
        {isCurrent && <SoFar>{T.soFar}</SoFar>}
        <small>
          {m.budget === null
            ? T.spentOnly(money(m.spent))
            : T.spentOf(money(m.spent), money(m.budget))}
        </small>
      </RowText>
      <Amount tone={tone}>{amount}</Amount>
    </Row>
  );
}

export default SavingsDialog;
