import { useMemo, useState } from 'react';
import {
  differenceInCalendarDays,
  format,
  formatDistanceToNowStrict,
  parseISO,
} from 'date-fns';
import AddRounded from '@mui/icons-material/AddRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import EventAvailableRounded from '@mui/icons-material/EventAvailableRounded';
import HourglassBottomRounded from '@mui/icons-material/HourglassBottomRounded';
import {
  FilterChip,
  HeroBanner,
  PageContainer,
  StatGrid,
  StatTile,
} from '@life-ledger/ui';
import { formatCurrency, getGreeting } from '@life-ledger/shared-utils';
import type { NoteInput } from '@life-ledger/shared-types';
import { DASHBOARD_PAGE_TEXT, DASHBOARD_TEXT } from '../../constants';
import { getMockBills } from '../../mock-data/bills';
import { getMockDocuments } from '../../mock-data/documents';
import { getMockAppointments } from '../../mock-data/health';
import { getMockVehicles } from '../../mock-data/vehicles';
import { useTasks } from '../../hooks/useTasks';
import { useNotes } from '../../hooks/useNotes';
import { useExpenses } from '../../hooks/useExpenses';
import { useDueItems } from '../../hooks/useDueItems';
import { DUE_SOON_HORIZON_DAYS, type DueItem } from '../../mock-data/dueSoon';
import { useCountUp } from '../../hooks/useCountUp';
import { useSettings } from '../../settings/SettingsContext';
import { TaskDialog } from '../Tasks/components/TaskDialog';
import { ExpenseDialog } from '../Expenses/components/ExpenseDialog';
import { NoteEditorDialog } from '../Notes/components/NoteEditorDialog';
import { BudgetPanel } from './components/BudgetPanel';
import { NotesPanel } from './components/NotesPanel';
import { TodayPanel } from './components/TodayPanel';
import { UpcomingPanel, type UpcomingItem } from './components/UpcomingPanel';
import { Board, QuickAdd } from './styles';

const RENEWAL_HORIZON_DAYS = 30;

/** Which stat tile is filtering the Upcoming panel, if any. */
type StatFilter = 'bills' | 'tasks' | 'health' | 'renewals';
type Adding = 'task' | 'expense' | 'note' | null;

/** Items each tile shows (Tasks is built from the task list instead). */
const FILTER_MATCH: Record<
  Exclude<StatFilter, 'tasks'>,
  (item: DueItem, days: number) => boolean
> = {
  bills: (i) => i.category === 'Bills',
  health: (i) => i.category === 'Health',
  renewals: (i, days) =>
    (i.category === 'Vehicles' || i.category === 'Documents') && days >= 0,
};

export function Dashboard() {
  // Tasks, notes and expenses come from the API; the rest is still mock.
  const { tasks, isLoading: tasksLoading, create: createTask } = useTasks();
  const { create: createNote } = useNotes();
  const month = format(new Date(), 'yyyy-MM');
  const { create: createExpense, remove: removeExpense } = useExpenses(month);
  const { items: monthDue } = useDueItems(RENEWAL_HORIZON_DAYS);
  const [filter, setFilter] = useState<StatFilter | null>(null);
  const [adding, setAdding] = useState<Adding>(null);
  const closeDialog = () => setAdding(null);
  const name = useSettings().settings.displayName.trim();

  const today = new Date();
  const daysTo = (d: Date) => differenceInCalendarDays(d, today);
  const dueSoon = monthDue.filter(
    (i) => daysTo(i.due) <= DUE_SOON_HORIZON_DAYS,
  );
  // "Tasks to do" counts every open task, so it lists them all: dated first.
  const openTaskItems: UpcomingItem[] = tasks
    .filter((t) => !t.done)
    .map((t) => ({
      id: `task-${t.id}`,
      title: t.title,
      category: t.list,
      due: t.dueOn ? parseISO(t.dueOn) : null,
    }))
    .sort(
      (a, b) => (a.due?.getTime() ?? Infinity) - (b.due?.getTime() ?? Infinity),
    );
  let upcoming: UpcomingItem[] = dueSoon;
  if (filter === 'tasks') upcoming = openTaskItems;
  else if (filter)
    upcoming = monthDue.filter((i) => FILTER_MATCH[filter](i, daysTo(i.due)));

  const tileProps = (f: StatFilter, label: string) => ({
    active: filter === f,
    onClick: () => setFilter((cur) => (cur === f ? null : f)),
    ariaLabel: DASHBOARD_PAGE_TEXT.filterAria(label),
  });

  const data = useMemo(() => {
    const now = new Date();
    const within = (d: Date, days: number) => {
      const diff = differenceInCalendarDays(d, now);
      return diff >= 0 && diff <= days;
    };
    const billsDue = getMockBills(now)
      .filter((b) => !b.paidOn && differenceInCalendarDays(b.due, now) <= 30)
      .reduce((t, b) => t + b.amount, 0);
    const next = getMockAppointments(now).sort(
      (a, b) => a.when.getTime() - b.when.getTime(),
    )[0];
    const renewals =
      getMockVehicles(now)
        .flatMap((v) => v.renewals)
        .filter((r) => within(r.due, RENEWAL_HORIZON_DAYS)).length +
      getMockDocuments(now).filter(
        (d) => d.expires && within(d.expires, RENEWAL_HORIZON_DAYS),
      ).length;
    return {
      billsDue,
      tasksLeft: tasks.filter((t) => !t.done).length,
      next,
      renewals,
    };
  }, [tasks]);

  // Stat numbers count up from zero, one tile after another.
  const billsDue = useCountUp(data.billsDue, 1000, 0);
  const tasksLeft = useCountUp(tasksLoading ? 0 : data.tasksLeft, 800, 80);
  const renewals = useCountUp(data.renewals, 800, 240);

  const saveNote = (input: Partial<NoteInput>) =>
    createNote({ title: '', content: '', pinned: false, ...input });
  const Q = DASHBOARD_PAGE_TEXT.quickAdd;

  return (
    <PageContainer>
      <HeroBanner
        title={`${getGreeting()}${name ? `, ${name}` : ''}!`}
        subtitle={DASHBOARD_TEXT.subtitle(dueSoon.length)}
        actions={
          <>
            <QuickAdd
              startIcon={<AddRounded />}
              onClick={() => setAdding('task')}
            >
              {Q.task}
            </QuickAdd>
            <QuickAdd
              startIcon={<AddRounded />}
              onClick={() => setAdding('expense')}
            >
              {Q.expense}
            </QuickAdd>
            <QuickAdd
              startIcon={<AddRounded />}
              onClick={() => setAdding('note')}
            >
              {Q.note}
            </QuickAdd>
          </>
        }
      />

      <StatGrid>
        <StatTile
          index={0}
          tint="peachSoft"
          icon={<ReceiptLongRounded />}
          value={formatCurrency(Math.round(billsDue))}
          label={DASHBOARD_PAGE_TEXT.statBillsDue}
          {...tileProps('bills', DASHBOARD_PAGE_TEXT.statBillsDue)}
        />
        <StatTile
          index={1}
          tint="mintSoft"
          icon={<CheckCircleRounded />}
          value={tasksLoading ? '–' : String(Math.round(tasksLeft))}
          label={DASHBOARD_PAGE_TEXT.statTasksLeft}
          {...tileProps('tasks', DASHBOARD_PAGE_TEXT.statTasksLeft)}
        />
        <StatTile
          index={2}
          tint="roseSoft"
          icon={<EventAvailableRounded />}
          value={
            data.next
              ? formatDistanceToNowStrict(data.next.when, { addSuffix: true })
              : DASHBOARD_PAGE_TEXT.none
          }
          label={DASHBOARD_PAGE_TEXT.statNextVisit}
          {...tileProps('health', DASHBOARD_PAGE_TEXT.statNextVisit)}
        />
        <StatTile
          index={3}
          tint="skySoft"
          icon={<HourglassBottomRounded />}
          value={String(Math.round(renewals))}
          label={DASHBOARD_PAGE_TEXT.statExpiring}
          {...tileProps('renewals', DASHBOARD_PAGE_TEXT.statExpiring)}
        />
      </StatGrid>

      <Board>
        <UpcomingPanel
          // Keyed by filter, so switching replays the rows' slide-in.
          key={filter ?? 'all'}
          index={0}
          title={
            filter
              ? DASHBOARD_PAGE_TEXT.filterTitles[filter]
              : DASHBOARD_TEXT.dueSoonTitle
          }
          items={upcoming}
          aside={
            filter && (
              <FilterChip
                label={DASHBOARD_PAGE_TEXT.showAll}
                active={false}
                onClick={() => setFilter(null)}
              />
            )
          }
        />
        <TodayPanel index={1} />
        <BudgetPanel index={2} />
        <NotesPanel index={3} />
      </Board>

      <TaskDialog
        open={adding === 'task'}
        onClose={closeDialog}
        onSave={createTask}
      />
      <ExpenseDialog
        open={adding === 'expense'}
        onClose={closeDialog}
        onSave={createExpense}
        onDelete={removeExpense}
      />
      <NoteEditorDialog
        open={adding === 'note'}
        onClose={closeDialog}
        onSave={saveNote}
      />
    </PageContainer>
  );
}

export default Dashboard;
