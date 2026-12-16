import { useEffect, useRef, useState } from 'react';
import { Checkbox } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import TodayRounded from '@mui/icons-material/TodayRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import { useNavigate } from 'react-router-dom';
import { parseISO } from 'date-fns';
import { EmptyState, reducedMotion, type PastelColor } from '@life-ledger/ui';
import { getDueInfo, getDueLabel } from '@life-ledger/shared-utils';
import type { Task } from '@life-ledger/shared-types';
import { DASHBOARD_PAGE_TEXT } from '../../../constants';
import { ROUTES } from '../../../constants/navigation';
import { useTasks } from '../../../hooks/useTasks';
import { PRIORITY_COLOR } from '../../Tasks/priority';
import { MoreButton, Muted, PANEL_ROWS, staggered } from '../styles';
import { Panel } from './Panel';

/** A ticked task stays (struck through) this long before it leaves. */
const HOLD_MS = 900;
/** With nothing due, show this many upcoming tasks instead. */
const NEXT_UP = 3;

const List = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  // minmax(0, ...) so a long title can't widen the row past the card.
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: theme.spacing(1.5),
}));
const Row = styled('li', {
  shouldForwardProp: (p) => p !== 'ticked',
})<{ ticked: boolean }>(({ theme, ticked }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  minWidth: 0,
  padding: theme.spacing(0.5, 1.25, 0.5, 0.5),
  borderRadius: 12,
  backgroundColor: ticked
    ? alpha(theme.palette.pastel.mint, 0.18)
    : theme.palette.action.hover,
  opacity: ticked ? 0.7 : 1,
  transition: 'background-color .3s, opacity .3s',
}));
const Title = styled('span', {
  shouldForwardProp: (p) => p !== 'ticked',
})<{ ticked: boolean }>(({ ticked }) => ({
  flexGrow: 1,
  minWidth: 0,
  fontSize: 14,
  fontWeight: 600,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  // Strike line grows left to right.
  backgroundImage: 'linear-gradient(currentColor, currentColor)',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: '0 55%',
  backgroundSize: ticked ? '100% 1.5px' : '0% 1.5px',
  transition: 'background-size .35s ease',
  ...reducedMotion,
}));
const When = styled('span', {
  shouldForwardProp: (p) => p !== 'late',
})<{ late: boolean }>(({ theme, late }) => ({
  flexShrink: 0,
  fontSize: 12,
  fontWeight: 700,
  padding: theme.spacing(0.25, 1),
  borderRadius: 999,
  backgroundColor: late
    ? theme.palette.pastel.roseSoft
    : theme.palette.pastel.peachSoft,
}));
const Dot = styled('span', {
  shouldForwardProp: (p) => p !== 'tone',
})<{ tone: PastelColor }>(({ theme, tone }) => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  flexShrink: 0,
  backgroundColor: theme.palette.pastel[tone],
}));

/** Overdue and due-today tasks, ticked off right here. */
export function TodayPanel({ index }: Readonly<{ index: number }>) {
  const { tasks, isLoading, toggleDone } = useTasks();
  const T = DASHBOARD_PAGE_TEXT.today;
  const navigate = useNavigate();
  /** Ticked here and still on show until their hold ends. */
  const [held, setHeld] = useState<Set<string>>(new Set());
  const timers = useRef(new Map<string, number>());
  useEffect(() => {
    const all = timers.current;
    return () => all.forEach((t) => clearTimeout(t));
  }, []);

  const release = (id: string) =>
    setHeld((s) => {
      const next = new Set(s);
      next.delete(id);
      return next;
    });

  const tick = (id: string) => {
    toggleDone(id);
    const pending = timers.current.get(id);
    if (pending) {
      // Un-ticked during the hold: it stays.
      clearTimeout(pending);
      timers.current.delete(id);
      release(id);
      return;
    }
    setHeld((s) => new Set(s).add(id));
    timers.current.set(
      id,
      window.setTimeout(() => {
        timers.current.delete(id);
        release(id);
      }, HOLD_MS),
    );
  };

  const daysOf = (t: Task) =>
    t.dueOn ? getDueInfo(parseISO(t.dueOn)).days : Infinity;
  const visible = tasks
    .filter((t) => !t.done || held.has(t.id))
    .sort((a, b) => daysOf(a) - daysOf(b));
  const dueNow = visible.filter((t) => daysOf(t) <= 0);
  const showingNext = dueNow.length === 0;
  const all = showingNext
    ? visible.filter((t) => t.dueOn).slice(0, NEXT_UP)
    : dueNow;
  const rows = all.slice(0, PANEL_ROWS);
  /** Open tasks you can't see here; they're on the Tasks page. */
  const moreOnTasks = tasks.filter((t) => !t.done).length - rows.length;

  return (
    <Panel
      title={T.title}
      icon={<TodayRounded />}
      tint="peachSoft"
      index={index}
    >
      {showingNext && !isLoading && (
        <Muted>{rows.length ? T.clearNext : T.clearAll}</Muted>
      )}
      {rows.length === 0 && !isLoading ? (
        <EmptyState title={T.emptyTitle} message={T.emptyMessage} />
      ) : (
        <List>
          {rows.map((t, i) => {
            const ticked = t.done;
            const info = t.dueOn ? getDueInfo(parseISO(t.dueOn)) : null;
            return (
              <Row key={t.id} ticked={ticked} sx={staggered(i)}>
                <Checkbox
                  size="small"
                  checked={ticked}
                  onChange={() => tick(t.id)}
                  slotProps={{ input: { 'aria-label': T.tickAria(t.title) } }}
                />
                <Dot tone={PRIORITY_COLOR[t.priority]} />
                <Title ticked={ticked}>{t.title}</Title>
                {info && (
                  <When late={info.status === 'overdue'}>
                    {getDueLabel(info)}
                  </When>
                )}
              </Row>
            );
          })}
        </List>
      )}
      {/* The full list lives on Tasks; this is the way there. */}
      {(all.length > 0 || moreOnTasks > 0) && (
        <MoreButton
          onClick={() => navigate(ROUTES.tasks)}
          endIcon={<ChevronRightRounded />}
        >
          {moreOnTasks > 0
            ? DASHBOARD_PAGE_TEXT.more(moreOnTasks)
            : DASHBOARD_PAGE_TEXT.viewAll}
        </MoreButton>
      )}
    </Panel>
  );
}
