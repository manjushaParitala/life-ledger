import { useState } from 'react';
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
import {
  getMockTasks,
  type Task,
  type TaskPriority,
} from '../../mock-data/tasks';
import { SOON_DAYS, dueChip } from '../../utils/due';
import {
  Burst,
  BurstDot,
  Check,
  Fill,
  PriorityDot,
  ProgressCard,
  ProgressText,
  Track,
} from './styles';

const PRIORITY_COLOR: Record<TaskPriority, PastelColor> = {
  high: 'rose',
  medium: 'peach',
  low: 'sky',
};
const PRIORITY_ORDER: Record<TaskPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};
const BURST_ANGLES = [0, 60, 120, 180, 240, 300];

const byPriorityThenDue = (a: Task, b: Task) =>
  PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
  (a.due?.getTime() ?? Infinity) - (b.due?.getTime() ?? Infinity);

export function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(() => getMockTasks());
  /** Task just ticked, to play the sparkle burst once. */
  const [justDone, setJustDone] = useState<string | null>(null);

  const toggle = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
    const task = tasks.find((t) => t.id === id);
    setJustDone(task && !task.done ? id : null);
  };

  const todo = tasks.filter((t) => !t.done).sort(byPriorityThenDue);
  const done = tasks.filter((t) => t.done);
  const pct = Math.round((done.length / tasks.length) * 100);

  const row = (t: Task, i: number) => {
    const chip = t.due ? dueChip(t.due, SOON_DAYS.bills) : null;
    return (
      <RowCard
        key={t.id}
        index={i}
        done={t.done}
        title={t.title}
        subtitle={t.list}
        leading={
          <Check
            type="button"
            checked={t.done}
            aria-pressed={t.done}
            aria-label={t.done ? TASKS_TEXT.markTodo : TASKS_TEXT.markDone}
            onClick={() => toggle(t.id)}
          >
            {t.done && <CheckRounded />}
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
            {!t.done && chip && (
              <StatusChip status={chip.status} label={chip.label} />
            )}
          </>
        }
      />
    );
  };

  return (
    <PageContainer>
      <PageHeader title={TASKS_TEXT.title} subtitle={TASKS_TEXT.subtitle} />

      <ProgressCard>
        <ProgressText>
          {TASKS_TEXT.progress(done.length, tasks.length)}
        </ProgressText>
        <Track
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <Fill pct={pct} />
        </Track>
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
    </PageContainer>
  );
}

export default Tasks;
