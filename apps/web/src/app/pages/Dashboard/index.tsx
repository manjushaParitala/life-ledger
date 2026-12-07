import { useMemo } from 'react';
import { differenceInCalendarDays, formatDistanceToNowStrict } from 'date-fns';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import EventAvailableRounded from '@mui/icons-material/EventAvailableRounded';
import HourglassBottomRounded from '@mui/icons-material/HourglassBottomRounded';
import {
  DueCard,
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
import { getMockTasks } from '../../mock-data/tasks';
import { getMockVehicles } from '../../mock-data/vehicles';
import { getDueSoon } from '../../mock-data/dueSoon';

/** Show at most this many cards in "Due soon". */
const MAX_DUE_CARDS = 8;
const RENEWAL_HORIZON_DAYS = 30;

export function Dashboard() {
  const data = useMemo(() => {
    const today = new Date();
    const within = (d: Date, days: number) => {
      const diff = differenceInCalendarDays(d, today);
      return diff >= 0 && diff <= days;
    };
    const billsDue = getMockBills(today)
      .filter((b) => !b.paidOn && differenceInCalendarDays(b.due, today) <= 30)
      .reduce((t, b) => t + b.amount, 0);
    const tasksLeft = getMockTasks(today).filter((t) => !t.done).length;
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
    return { billsDue, tasksLeft, next, renewals, dueSoon: getDueSoon(today) };
  }, []);

  return (
    <PageContainer>
      <HeroBanner
        title={`${getGreeting()}!`}
        subtitle={DASHBOARD_TEXT.subtitle(data.dueSoon.length)}
      />

      <StatGrid>
        <StatTile
          index={0}
          tint="peachSoft"
          icon={<ReceiptLongRounded />}
          value={formatCurrency(data.billsDue)}
          label={DASHBOARD_PAGE_TEXT.statBillsDue}
        />
        <StatTile
          index={1}
          tint="mintSoft"
          icon={<CheckCircleRounded />}
          value={String(data.tasksLeft)}
          label={DASHBOARD_PAGE_TEXT.statTasksLeft}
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
        />
        <StatTile
          index={3}
          tint="skySoft"
          icon={<HourglassBottomRounded />}
          value={String(data.renewals)}
          label={DASHBOARD_PAGE_TEXT.statExpiring}
        />
      </StatGrid>

      <Section title={DASHBOARD_TEXT.dueSoonTitle}>
        <SectionGrid min={220}>
          {data.dueSoon.slice(0, MAX_DUE_CARDS).map((item, index) => (
            <DueCard key={item.id} index={index} {...item} />
          ))}
        </SectionGrid>
      </Section>
    </PageContainer>
  );
}

export default Dashboard;
