import { useMemo, useState } from 'react';
import {
  differenceInCalendarDays,
  formatDistanceToNowStrict,
  parseISO,
} from 'date-fns';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import EventAvailableRounded from '@mui/icons-material/EventAvailableRounded';
import HourglassBottomRounded from '@mui/icons-material/HourglassBottomRounded';
import {
  DueCard,
  EmptyState,
  FilterChip,
  HeroBanner,
  PageContainer,
  Section,
  SectionGrid,
  StatGrid,
  StatTile,
} from '@life-ledger/ui';
import { formatCurrency, getGreeting } from '@life-ledger/shared-utils';
import { DASHBOARD_PAGE_TEXT, DASHBOARD_TEXT } from '../../constants';
import { getMockBills } from '../../mock-data/bills';
import { getMockDocuments } from '../../mock-data/documents';
import { getMockAppointments } from '../../mock-data/health';
import { getMockVehicles } from '../../mock-data/vehicles';
import { useTasks } from '../../hooks/useTasks';
import { useDueItems } from '../../hooks/useDueItems';
import { DUE_SOON_HORIZON_DAYS, type DueItem } from '../../mock-data/dueSoon';
import { useCountUp } from '../../hooks/useCountUp';
import { AsideRow, CountBadge } from './styles';
import { useSettings } from '../../settings/SettingsContext';

/** Show at most this many cards in "Due soon". */
const MAX_DUE_CARDS = 8;
const RENEWAL_HORIZON_DAYS = 30;

/** A card in the section: like a due item, but a task may have no date. */
type DueCardItem = Omit<DueItem, 'due'> & { due: Date | null };

/** Which stat tile is filtering the cards below, if any. */
type StatFilter = 'bills' | 'tasks' | 'health' | 'renewals';

/** Cards each tile shows (Tasks is built from the task list instead). */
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
  // Tasks come from the API; bills, vehicles, documents and health are still mock.
  const { tasks, isLoading: tasksLoading } = useTasks();
  // 30 days ahead, so the month-wide tiles have cards to show when picked.
  const { items: monthDue } = useDueItems(RENEWAL_HORIZON_DAYS);
  const [filter, setFilter] = useState<StatFilter | null>(null);
  const toggle = (f: StatFilter) => setFilter((cur) => (cur === f ? null : f));

  const today = new Date();
  const daysTo = (d: Date) => differenceInCalendarDays(d, today);
  const dueSoon = monthDue.filter(
    (i) => daysTo(i.due) <= DUE_SOON_HORIZON_DAYS,
  );
  // "Tasks to do" counts every open task, so its cards come straight from the
  // task list: dated ones first (soonest first), then the undated ones.
  const openTaskCards: DueCardItem[] = tasks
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
  let cards: DueCardItem[] = dueSoon.slice(0, MAX_DUE_CARDS);
  if (filter === 'tasks') cards = openTaskCards;
  else if (filter)
    cards = monthDue.filter((i) => FILTER_MATCH[filter](i, daysTo(i.due)));
  const tileProps = (f: StatFilter, label: string) => ({
    active: filter === f,
    onClick: () => toggle(f),
    ariaLabel: DASHBOARD_PAGE_TEXT.filterAria(label),
  });
  const name = useSettings().settings.displayName.trim();

  const data = useMemo(() => {
    const today = new Date();
    const within = (d: Date, days: number) => {
      const diff = differenceInCalendarDays(d, today);
      return diff >= 0 && diff <= days;
    };
    const billsDue = getMockBills(today)
      .filter((b) => !b.paidOn && differenceInCalendarDays(b.due, today) <= 30)
      .reduce((t, b) => t + b.amount, 0);
    const openTasks = tasks.filter((t) => !t.done);
    const next = getMockAppointments(today).sort(
      (a, b) => a.when.getTime() - b.when.getTime(),
    )[0];
    const renewals =
      getMockVehicles(today)
        .flatMap((v) => v.renewals)
        .filter((r) => within(r.due, RENEWAL_HORIZON_DAYS)).length +
      getMockDocuments(today).filter(
        (d) => d.expires && within(d.expires, RENEWAL_HORIZON_DAYS),
      ).length;
    return { billsDue, tasksLeft: openTasks.length, next, renewals };
  }, [tasks]);

  // Stat numbers count up from zero, one tile after another.
  const billsDue = useCountUp(data.billsDue, 1000, 0);
  const tasksLeft = useCountUp(tasksLoading ? 0 : data.tasksLeft, 800, 80);
  const renewals = useCountUp(data.renewals, 800, 240);
  const dueCount = cards.length;

  return (
    <PageContainer>
      <HeroBanner
        title={`${getGreeting()}${name ? `, ${name}` : ''}!`}
        subtitle={DASHBOARD_TEXT.subtitle(dueSoon.length)}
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

      <Section
        title={
          filter
            ? DASHBOARD_PAGE_TEXT.filterTitles[filter]
            : DASHBOARD_TEXT.dueSoonTitle
        }
        aside={
          <AsideRow>
            {dueCount > 0 && (
              <CountBadge key={`${filter}-${dueCount}`}>{dueCount}</CountBadge>
            )}
            {filter && (
              <FilterChip
                label={DASHBOARD_PAGE_TEXT.showAll}
                active={false}
                onClick={() => setFilter(null)}
              />
            )}
          </AsideRow>
        }
      >
        {cards.length === 0 ? (
          <EmptyState
            title={DASHBOARD_PAGE_TEXT.filterEmptyTitle}
            message={DASHBOARD_PAGE_TEXT.filterEmptyMessage}
          />
        ) : (
          // Keyed by filter, so switching replays the pour-in for the new set.
          <SectionGrid min={220} key={filter ?? 'all'}>
            {cards.map((item, index) => (
              <DueCard
                key={item.id}
                index={index}
                liquidHorizonDays={
                  filter ? RENEWAL_HORIZON_DAYS : DUE_SOON_HORIZON_DAYS
                }
                {...item}
              />
            ))}
          </SectionGrid>
        )}
      </Section>
    </PageContainer>
  );
}

export default Dashboard;
