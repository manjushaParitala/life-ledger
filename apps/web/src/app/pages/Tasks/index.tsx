import { useEffect, useRef, useState } from 'react';
import { parseISO } from 'date-fns';
import { Button } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import {
  EmptyState,
  PageContainer,
  PageHeader,
  RowCard,
  Section,
  SectionStack,
  StatusChip,
  type PastelColor,
} from '@life-ledger/ui';
import { TASKS_TEXT } from '../../constants';
import type { Task, TaskPriority } from '@life-ledger/shared-types';
import { useTasks } from '../../hooks/useTasks';
import { useSettings } from '../../settings/SettingsContext';
import { SOON_DAYS, dueChip } from '../../utils/due';
import { TaskDialog } from './components/TaskDialog';
import { PRIORITY_COLOR } from './priority';
import {
  Burst,
  BurstDot,
  Check,
  Confetti,
  Fill,
  NewButton,
  LEAVE_MS,
  PriorityDot,
  ProgressCard,
  ProgressText,
  RowSlot,
  Track,
} from './styles';

const PRIORITY_ORDER: Record<TaskPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};
const BURST_ANGLES = [0, 60, 120, 180, 240, 300];
/** How long a ticked task stays in To-do, checked and struck, before it leaves. */
const HOLD_MS = 800;

/** Where confetti lands around the card (% of its box), and its colours. */
const CONFETTI: { x: number; y: number; tint: PastelColor }[] = [
  { x: 4, y: -20, tint: 'peach' },
  { x: 18, y: 90, tint: 'mint' },
  { x: 33, y: -30, tint: 'butter' },
  { x: 48, y: 95, tint: 'rose' },
  { x: 62, y: -25, tint: 'sky' },
  { x: 76, y: 90, tint: 'lavender' },
  { x: 90, y: -15, tint: 'peach' },
  { x: 97, y: 70, tint: 'butter' },
];
const CONFETTI_MS = 1600;

/** A task changing section: first held in place, then sliding out. */
interface Move {
  phase: 'holding' | 'leaving';
  /** The section it stays in until the move finishes. */
  from: 'todo' | 'done';
}

const byPriorityThenDue = (a: Task, b: Task) =>
  PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
  (a.dueOn ?? '\uffff').localeCompare(b.dueOn ?? '\uffff');

export function Tasks() {
  const { tasks, isLoading, isError, retry, toggleDone, create } = useTasks();
  const [adding, setAdding] = useState(false);
  const { celebrations } = useSettings().settings;
  /** Task just ticked, to play the sparkle burst once. */
  const [justDone, setJustDone] = useState<string | null>(null);

  /**
   * Tasks already saved with their new state but still shown in their old
   * section while they animate out. Only the move waits, not the save.
   */
  const [moving, setMoving] = useState<Record<string, Move>>({});
  const timers = useRef(new Map<string, number[]>());
  useEffect(() => {
    const all = timers.current;
    return () => all.forEach((ids) => ids.forEach((t) => clearTimeout(t)));
  }, []);

  const setMove = (id: string, move?: Move) =>
    setMoving(({ [id]: _, ...rest }) =>
      move ? { ...rest, [id]: move } : rest,
    );

  const toggle = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    toggleDone(id);
    if (moving[id]) {
      // Clicked again before it left: cancel the move, it stays put.
      timers.current.get(id)?.forEach((t) => clearTimeout(t));
      timers.current.delete(id);
      setMove(id);
      setJustDone(null);
      return;
    }
    const from = task.done ? 'done' : 'todo';
    setJustDone(celebrations && from === 'todo' ? id : null);
    setMove(id, { phase: 'holding', from });
    timers.current.set(id, [
      window.setTimeout(() => setMove(id, { phase: 'leaving', from }), HOLD_MS),
      window.setTimeout(() => {
        timers.current.delete(id);
        setMove(id);
      }, HOLD_MS + LEAVE_MS),
    ]);
  };

  /** Where a task is shown: its old section while moving, else by its state. */
  const shownIn = (t: Task) => moving[t.id]?.from ?? (t.done ? 'done' : 'todo');
  /** Checked state as shown: the new one, even before the cache catches up. */
  const isTicked = (t: Task) => {
    const move = moving[t.id];
    return move ? move.from === 'todo' : t.done;
  };

  const todo = tasks
    .filter((t) => shownIn(t) === 'todo')
    .sort(byPriorityThenDue);
  const done = tasks.filter((t) => shownIn(t) === 'done');
  // Progress follows the saved state, so the bar moves the moment you click.
  const doneCount = tasks.filter(isTicked).length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  // Confetti the moment the last open task is ticked (not on page load).
  const [confetti, setConfetti] = useState(false);
  const prevPct = useRef<number | null>(null);
  useEffect(() => {
    if (isLoading) return;
    const was = prevPct.current;
    prevPct.current = pct;
    if (!celebrations || was === null || was >= 100 || pct !== 100) return;
    setConfetti(true);
    const t = window.setTimeout(() => setConfetti(false), CONFETTI_MS);
    return () => window.clearTimeout(t);
  }, [pct, isLoading, celebrations]);

  const row = (t: Task, i: number) => {
    const chip = t.dueOn ? dueChip(parseISO(t.dueOn), SOON_DAYS.bills) : null;
    const ticked = isTicked(t);
    return (
      <RowSlot key={t.id} leaving={moving[t.id]?.phase === 'leaving'}>
        <RowCard
          index={i}
          done={ticked}
          title={t.title}
          subtitle={t.list}
          leading={
            <Check
              type="button"
              checked={ticked}
              aria-pressed={ticked}
              aria-label={ticked ? TASKS_TEXT.markTodo : TASKS_TEXT.markDone}
              onClick={() => toggle(t.id)}
            >
              {ticked && <CheckRounded />}
              {justDone === t.id &&
                BURST_ANGLES.map((a) => (
                  <Burst key={a} angle={a}>
                    <BurstDot />
                  </Burst>
                ))}
            </Check>
          }
          trailing={
            <>
              <PriorityDot color={PRIORITY_COLOR[t.priority]}>
                {TASKS_TEXT.priority[t.priority]}
              </PriorityDot>
              {!ticked && chip && (
                <StatusChip status={chip.status} label={chip.label} />
              )}
            </>
          }
        />
      </RowSlot>
    );
  };

  return (
    <PageContainer>
      <PageHeader
        title={TASKS_TEXT.title}
        subtitle={TASKS_TEXT.subtitle}
        action={
          <NewButton
            variant="contained"
            startIcon={<AddRounded />}
            beckon={!isLoading && !isError && tasks.length === 0}
            onClick={() => setAdding(true)}
          >
            {TASKS_TEXT.newTask}
          </NewButton>
        }
      />

      {isError && (
        <EmptyState
          title={TASKS_TEXT.loadFailedTitle}
          message={TASKS_TEXT.loadFailedMessage}
          action={
            <Button variant="contained" onClick={() => retry()}>
              {TASKS_TEXT.retry}
            </Button>
          }
        />
      )}
      {!isLoading && !isError && (
        <>
          <ProgressCard>
            <ProgressText>
              {TASKS_TEXT.progress(doneCount, tasks.length)}
            </ProgressText>
            <Track
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <Fill pct={pct} />
            </Track>
            {confetti &&
              CONFETTI.map((c, i) => (
                <Confetti key={i} {...c} delayMs={i * 60} aria-hidden />
              ))}
          </ProgressCard>

          {todo.length === 0 ? (
            <EmptyState
              title={TASKS_TEXT.allDoneTitle}
              message={TASKS_TEXT.allDoneMessage}
            />
          ) : (
            <Section title={TASKS_TEXT.todo} aside={String(todo.length)}>
              <SectionStack>{todo.map(row)}</SectionStack>
            </Section>
          )}

          {done.length > 0 && (
            <Section title={TASKS_TEXT.done}>
              <SectionStack>{done.map(row)}</SectionStack>
            </Section>
          )}
        </>
      )}

      <TaskDialog
        open={adding}
        onClose={() => setAdding(false)}
        onSave={create}
      />
    </PageContainer>
  );
}

export default Tasks;
