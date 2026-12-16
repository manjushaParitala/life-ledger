import { useMemo, useState } from 'react';
import { differenceInCalendarDays, format, parseISO } from 'date-fns';
import AddRounded from '@mui/icons-material/AddRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import AccountBalanceWalletRounded from '@mui/icons-material/AccountBalanceWalletRounded';
import StickyNote2Rounded from '@mui/icons-material/StickyNote2Rounded';
import { useNavigate } from 'react-router-dom';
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
import { useTasks } from '../../hooks/useTasks';
import { useNotes } from '../../hooks/useNotes';
import { useExpenses } from '../../hooks/useExpenses';
import { useDueItems } from '../../hooks/useDueItems';
import { DUE_SOON_HORIZON_DAYS } from '../../mock-data/dueSoon';
import { ROUTES } from '../../constants/navigation';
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

/** Which stat tile is filtering the Upcoming panel, if any. */
type StatFilter = 'tasks' | 'overdue';
type Adding = 'task' | 'expense' | 'note' | null;

export function Dashboard() {
  const { tasks, isLoading: tasksLoading, create: createTask } = useTasks();
  const { notes, isLoading: notesLoading, create: createNote } = useNotes();
  const month = format(new Date(), 'yyyy-MM');
  const {
    expenses,
    isLoading: expensesLoading,
    create: createExpense,
    remove: removeExpense,
  } = useExpenses(month);
  const { items: dueItems } = useDueItems();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<StatFilter | null>(null);
  const [adding, setAdding] = useState<Adding>(null);
  const closeDialog = () => setAdding(null);
  const name = useSettings().settings.displayName.trim();

  const today = new Date();
  const daysTo = (d: Date) => differenceInCalendarDays(d, today);
  const dueSoon = dueItems.filter(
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
  const overdueItems = openTaskItems.filter((i) => i.due && daysTo(i.due) < 0);
  let upcoming: UpcomingItem[] = dueSoon;
  if (filter === 'tasks') upcoming = openTaskItems;
  else if (filter === 'overdue') upcoming = overdueItems;

  const tileProps = (f: StatFilter, label: string) => ({
    active: filter === f,
    onClick: () => setFilter((cur) => (cur === f ? null : f)),
    ariaLabel: DASHBOARD_PAGE_TEXT.filterAria(label),
  });

  const spentTotal = useMemo(
    () => expenses.reduce((t, e) => t + e.amount, 0),
    [expenses],
  );

  // Stat numbers count up from zero, one tile after another.
  const tasksLeft = useCountUp(tasksLoading ? 0 : openTaskItems.length, 800, 0);
  const overdue = useCountUp(tasksLoading ? 0 : overdueItems.length, 800, 80);
  const spent = useCountUp(expensesLoading ? 0 : spentTotal, 1000, 160);
  const noteCount = useCountUp(notesLoading ? 0 : notes.length, 800, 240);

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
          tint="mintSoft"
          icon={<CheckCircleRounded />}
          value={tasksLoading ? '–' : String(Math.round(tasksLeft))}
          label={DASHBOARD_PAGE_TEXT.statTasksLeft}
          {...tileProps('tasks', DASHBOARD_PAGE_TEXT.statTasksLeft)}
        />
        <StatTile
          index={1}
          tint="roseSoft"
          icon={<ErrorOutlineRounded />}
          value={tasksLoading ? '–' : String(Math.round(overdue))}
          label={DASHBOARD_PAGE_TEXT.statOverdue}
          {...tileProps('overdue', DASHBOARD_PAGE_TEXT.statOverdue)}
        />
        <StatTile
          index={2}
          tint="lavenderSoft"
          icon={<AccountBalanceWalletRounded />}
          value={expensesLoading ? '–' : formatCurrency(Math.round(spent))}
          label={DASHBOARD_PAGE_TEXT.statSpent}
          onClick={() => navigate(ROUTES.expenses)}
          ariaLabel={DASHBOARD_PAGE_TEXT.openAria(
            DASHBOARD_PAGE_TEXT.statSpent,
          )}
        />
        <StatTile
          index={3}
          tint="butterSoft"
          icon={<StickyNote2Rounded />}
          value={notesLoading ? '–' : String(Math.round(noteCount))}
          label={DASHBOARD_PAGE_TEXT.statNotes}
          onClick={() => navigate(ROUTES.notes)}
          ariaLabel={DASHBOARD_PAGE_TEXT.openAria(
            DASHBOARD_PAGE_TEXT.statNotes,
          )}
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
