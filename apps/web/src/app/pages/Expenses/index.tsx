import { useMemo, useState } from 'react';
import { Button, IconButton } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import AccountBalanceWalletRounded from '@mui/icons-material/AccountBalanceWalletRounded';
import AccountBalanceRounded from '@mui/icons-material/AccountBalanceRounded';
import SavingsRounded from '@mui/icons-material/SavingsRounded';
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded';
import EmojiEventsRounded from '@mui/icons-material/EmojiEventsRounded';
import ReceiptRounded from '@mui/icons-material/ReceiptRounded';
import {
  addMonths,
  format,
  isToday,
  isYesterday,
  parse,
  parseISO,
} from 'date-fns';
import {
  ChipRow,
  EmptyState,
  FilterChip,
  PageContainer,
  PageHeader,
  RowCard,
  Section,
  SectionStack,
  StatGrid,
  StatTile,
} from '@life-ledger/ui';
import { formatCurrency } from '@life-ledger/shared-utils';
import type {
  Expense,
  ExpenseCategory,
  ExpenseInput,
} from '@life-ledger/shared-types';
import { EXPENSE_CATEGORY_META, EXPENSES_TEXT } from '../../constants';
import { useExpenses } from '../../hooks/useExpenses';
import { useBudget } from '../../hooks/useBudget';
import { useCountUp } from '../../hooks/useCountUp';
import { BudgetDialog } from './components/BudgetDialog';
import { ExpenseDialog } from './components/ExpenseDialog';
import { SavingsDialog } from './components/SavingsDialog';
import {
  Amount,
  Bar,
  DayGroup,
  DayHeading,
  Dot,
  Groups,
  HeaderActions,
  Legend,
  LegendItem,
  LegendLabel,
  LegendValue,
  MonthLabel,
  MonthSwitcher,
  Segment,
} from './styles';

const monthKey = (d: Date) => format(d, 'yyyy-MM');
const monthDate = (key: string) => parse(key, 'yyyy-MM', new Date());

const dayLabel = (iso: string) => {
  const d = parseISO(iso);
  if (isToday(d)) return EXPENSES_TEXT.today;
  if (isYesterday(d)) return EXPENSES_TEXT.yesterday;
  return format(d, 'EEE, dd MMM');
};

const sum = (list: Expense[]) => list.reduce((t, e) => t + e.amount, 0);

export function Expenses() {
  const [month, setMonth] = useState(() => monthKey(new Date()));
  const [filter, setFilter] = useState<ExpenseCategory | 'all'>('all');
  const [dialog, setDialog] = useState<{ open: boolean; expense?: Expense }>({
    open: false,
  });
  const { expenses, isLoading, isError, retry, create, update, remove } =
    useExpenses(month);
  const {
    budget,
    source: budgetSource,
    defaultAmount,
    save: saveBudget,
  } = useBudget(month);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [savingsOpen, setSavingsOpen] = useState(false);

  const isCurrentMonth = month === monthKey(new Date());
  const monthName = format(monthDate(month), 'MMMM yyyy');
  const shiftMonth = (n: number) => {
    setMonth((m) => monthKey(addMonths(monthDate(m), n)));
    setFilter('all');
  };

  const total = sum(expenses);
  const left = budget === null ? null : budget - total;
  // Money counts up when the page or month loads.
  const shownTotal = useCountUp(total, 900, 80);
  const shownLeft = useCountUp(Math.abs(left ?? 0), 900, 160);
  const usedPct = budget ? Math.round((total / budget) * 100) : null;

  const byCategory = useMemo(
    () =>
      (Object.keys(EXPENSE_CATEGORY_META) as ExpenseCategory[])
        .map((key) => ({
          key,
          ...EXPENSE_CATEGORY_META[key],
          amount: sum(expenses.filter((e) => e.category === key)),
        }))
        .filter((c) => c.amount > 0)
        .sort((a, b) => b.amount - a.amount),
    [expenses],
  );

  const visible =
    filter === 'all' ? expenses : expenses.filter((e) => e.category === filter);
  const days = useMemo(() => {
    const groups = new Map<string, Expense[]>();
    for (const e of visible)
      groups.set(e.spentOn, [...(groups.get(e.spentOn) ?? []), e]);
    return [...groups.entries()];
  }, [visible]);

  const handleSave = async (input: ExpenseInput) => {
    if (dialog.expense) return update(dialog.expense.id, input);
    const created = await create(input);
    // Jump to the month the new expense belongs to, so it's visible.
    setMonth(created.spentOn.slice(0, 7));
    return created;
  };

  const pct = (n: number) => Math.round((n / total) * 100);
  const ready = !isLoading && !isError;

  return (
    <PageContainer>
      <PageHeader
        title={EXPENSES_TEXT.title}
        subtitle={EXPENSES_TEXT.subtitle}
        action={
          <HeaderActions>
            <MonthSwitcher>
              <IconButton
                size="small"
                aria-label={EXPENSES_TEXT.prevMonth}
                onClick={() => shiftMonth(-1)}
              >
                <ChevronLeftRounded />
              </IconButton>
              <MonthLabel aria-live="polite">{monthName}</MonthLabel>
              <IconButton
                size="small"
                aria-label={EXPENSES_TEXT.nextMonth}
                disabled={isCurrentMonth}
                onClick={() => shiftMonth(1)}
              >
                <ChevronRightRounded />
              </IconButton>
            </MonthSwitcher>
            <Button
              variant="contained"
              startIcon={<AddRounded />}
              onClick={() => setDialog({ open: true })}
            >
              {EXPENSES_TEXT.addButton}
            </Button>
          </HeaderActions>
        }
      />

      {isError && (
        <EmptyState
          title={EXPENSES_TEXT.loadFailedTitle}
          message={EXPENSES_TEXT.loadFailedMessage}
          action={
            <Button variant="contained" onClick={() => retry()}>
              {EXPENSES_TEXT.retry}
            </Button>
          }
        />
      )}

      {ready && (
        <StatGrid key={month}>
          <StatTile
            index={0}
            tint="butterSoft"
            icon={<AccountBalanceRounded />}
            value={
              budget === null ? EXPENSES_TEXT.setBudget : formatCurrency(budget)
            }
            label={
              budgetSource === 'month'
                ? EXPENSES_TEXT.budgetThisMonth
                : EXPENSES_TEXT.statBudget
            }
            onClick={() => setBudgetOpen(true)}
            ariaLabel={EXPENSES_TEXT.editBudgetAria}
          />
          <StatTile
            index={1}
            tint="lavenderSoft"
            icon={<AccountBalanceWalletRounded />}
            value={formatCurrency(Math.round(shownTotal))}
            label={EXPENSES_TEXT.statSpent}
          />
          {left === null ? null : left >= 0 ? (
            <StatTile
              index={2}
              tint="mintSoft"
              icon={<SavingsRounded />}
              value={formatCurrency(Math.round(shownLeft))}
              label={EXPENSES_TEXT.statLeft}
              onClick={() => setSavingsOpen(true)}
              ariaLabel={EXPENSES_TEXT.historyAria}
            />
          ) : (
            <StatTile
              index={2}
              tint="roseSoft"
              icon={<WarningAmberRounded />}
              value={formatCurrency(Math.round(shownLeft))}
              label={EXPENSES_TEXT.statOver}
              onClick={() => setSavingsOpen(true)}
              ariaLabel={EXPENSES_TEXT.historyAria}
            />
          )}
          <StatTile
            index={3}
            tint="peachSoft"
            icon={<EmojiEventsRounded />}
            value={byCategory[0]?.label ?? '-'}
            label={EXPENSES_TEXT.statTop}
          />
          <StatTile
            index={4}
            tint="skySoft"
            icon={<ReceiptRounded />}
            value={String(expenses.length)}
            label={EXPENSES_TEXT.statCount(expenses.length)}
          />
        </StatGrid>
      )}

      {ready && expenses.length === 0 && (
        <EmptyState
          title={EXPENSES_TEXT.emptyTitle(monthName)}
          message={EXPENSES_TEXT.emptyMessage}
          action={
            <Button
              variant="contained"
              startIcon={<AddRounded />}
              onClick={() => setDialog({ open: true })}
            >
              {EXPENSES_TEXT.addButton}
            </Button>
          }
        />
      )}

      {ready && expenses.length > 0 && (
        <>
          <Section
            title={EXPENSES_TEXT.breakdown}
            aside={
              usedPct === null ? undefined : EXPENSES_TEXT.ofBudget(usedPct)
            }
          >
            <div key={month}>
              <Bar
                role="img"
                aria-label={byCategory
                  .map((c) => `${c.label} ${pct(c.amount)}%`)
                  .join(', ')}
              >
                {byCategory.map((c, i) => (
                  <Segment
                    key={c.key}
                    color={c.color}
                    pct={(c.amount / total) * 100}
                    delayMs={i * 120}
                  />
                ))}
              </Bar>
              <Legend>
                {byCategory.map((c, i) => (
                  <LegendItem key={c.key} delayMs={300 + i * 70}>
                    <Dot color={c.color} className="legend-dot" />
                    <LegendLabel>{c.label}</LegendLabel>
                    <LegendValue>{formatCurrency(c.amount)}</LegendValue>
                  </LegendItem>
                ))}
              </Legend>
            </div>
          </Section>

          <Section title={EXPENSES_TEXT.recent}>
            <ChipRow>
              <FilterChip
                label={EXPENSES_TEXT.all}
                active={filter === 'all'}
                onClick={() => setFilter('all')}
              />
              {byCategory.map((c) => (
                <FilterChip
                  key={c.key}
                  label={c.label}
                  active={filter === c.key}
                  onClick={() => setFilter(c.key)}
                />
              ))}
            </ChipRow>

            {visible.length === 0 ? (
              <EmptyState
                title={EXPENSES_TEXT.noMatchTitle}
                message={EXPENSES_TEXT.noMatchMessage}
              />
            ) : (
              <Groups>
                {days.map(([day, list]) => (
                  <DayGroup key={day}>
                    <DayHeading>
                      <span>{dayLabel(day)}</span>
                      <span>{formatCurrency(sum(list))}</span>
                    </DayHeading>
                    <SectionStack>
                      {list.map((e, i) => {
                        const meta = EXPENSE_CATEGORY_META[e.category];
                        return (
                          <RowCard
                            key={e.id}
                            index={i}
                            icon={<meta.Icon />}
                            tint={meta.soft}
                            title={e.title}
                            subtitle={[meta.label, e.method, e.note]
                              .filter(Boolean)
                              .join(' · ')}
                            trailing={
                              <Amount>-{formatCurrency(e.amount)}</Amount>
                            }
                            onClick={() =>
                              setDialog({ open: true, expense: e })
                            }
                            ariaLabel={EXPENSES_TEXT.editAria(e.title)}
                          />
                        );
                      })}
                    </SectionStack>
                  </DayGroup>
                ))}
              </Groups>
            )}
          </Section>
        </>
      )}

      <ExpenseDialog
        open={dialog.open}
        expense={dialog.expense}
        onClose={() => setDialog((d) => ({ ...d, open: false }))}
        onSave={handleSave}
        onDelete={remove}
      />
      <SavingsDialog
        open={savingsOpen}
        current={monthKey(new Date())}
        onClose={() => setSavingsOpen(false)}
      />
      <BudgetDialog
        open={budgetOpen}
        monthName={monthName}
        current={budget}
        source={budgetSource}
        defaultAmount={defaultAmount}
        onClose={() => setBudgetOpen(false)}
        onSave={saveBudget}
      />
    </PageContainer>
  );
}

export default Expenses;
