import { useMemo } from 'react';
import { differenceInCalendarDays, isSameMonth } from 'date-fns';
import ElectricBoltRounded from '@mui/icons-material/ElectricBoltRounded';
import SubscriptionsRounded from '@mui/icons-material/SubscriptionsRounded';
import CreditCardRounded from '@mui/icons-material/CreditCardRounded';
import HomeRounded from '@mui/icons-material/HomeRounded';
import HealthAndSafetyRounded from '@mui/icons-material/HealthAndSafetyRounded';
import AccountBalanceRounded from '@mui/icons-material/AccountBalanceRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded';
import TaskAltRounded from '@mui/icons-material/TaskAltRounded';
import {
  DueCard,
  PageContainer,
  PageHeader,
  RowCard,
  Section,
  SectionGrid,
  SectionStack,
  StatGrid,
  StatTile,
  StatusChip,
  type PastelColor,
} from '@life-ledger/ui';
import { formatCurrency, formatDate } from '@life-ledger/shared-utils';
import { BILLS_TEXT } from '../../constants';
import { getMockBills, type BillCategory } from '../../mock-data/bills';
import { SOON_DAYS } from '../../utils/due';
import { Amount } from './styles';

export const BILL_ICONS: Record<
  BillCategory,
  { Icon: typeof ElectricBoltRounded; tint: PastelColor }
> = {
  utility: { Icon: ElectricBoltRounded, tint: 'butterSoft' },
  subscription: { Icon: SubscriptionsRounded, tint: 'roseSoft' },
  card: { Icon: CreditCardRounded, tint: 'skySoft' },
  rent: { Icon: HomeRounded, tint: 'lavenderSoft' },
  insurance: { Icon: HealthAndSafetyRounded, tint: 'mintSoft' },
  loan: { Icon: AccountBalanceRounded, tint: 'peachSoft' },
};

export function Bills() {
  const today = new Date();
  const bills = useMemo(() => getMockBills(), []);

  const unpaid = bills
    .filter((b) => !b.paidOn)
    .sort((a, b) => a.due.getTime() - b.due.getTime());
  const paid = bills
    .filter((b) => b.paidOn)
    .sort(
      (a, b) => (b.paidOn as Date).getTime() - (a.paidOn as Date).getTime(),
    );
  const dueIn30 = unpaid.filter(
    (b) => differenceInCalendarDays(b.due, today) <= 30,
  );
  const overdue = unpaid.filter(
    (b) => differenceInCalendarDays(b.due, today) < 0,
  );
  const paidThisMonth = paid.filter((b) =>
    isSameMonth(b.paidOn as Date, today),
  );
  const sum = (list: typeof bills) => list.reduce((t, b) => t + b.amount, 0);

  return (
    <PageContainer>
      <PageHeader title={BILLS_TEXT.title} subtitle={BILLS_TEXT.subtitle} />

      <StatGrid>
        <StatTile
          index={0}
          tint="peachSoft"
          icon={<ReceiptLongRounded />}
          value={formatCurrency(sum(dueIn30))}
          label={BILLS_TEXT.statDue}
        />
        <StatTile
          index={1}
          tint="roseSoft"
          icon={<WarningAmberRounded />}
          value={String(overdue.length)}
          label={BILLS_TEXT.statOverdue}
        />
        <StatTile
          index={2}
          tint="mintSoft"
          icon={<TaskAltRounded />}
          value={formatCurrency(sum(paidThisMonth))}
          label={BILLS_TEXT.statPaid}
        />
        <StatTile
          index={3}
          tint="skySoft"
          icon={<SubscriptionsRounded />}
          value={String(
            bills.filter((b) => b.category === 'subscription').length,
          )}
          label={BILLS_TEXT.statSubscriptions}
        />
      </StatGrid>

      <Section title={BILLS_TEXT.upcoming}>
        <SectionGrid min={220}>
          {unpaid.map((b, i) => (
            <DueCard
              key={b.id}
              index={i}
              title={b.name}
              category={b.provider}
              due={b.due}
              amount={b.amount}
              soonWindowDays={SOON_DAYS.bills}
            />
          ))}
        </SectionGrid>
      </Section>

      <Section title={BILLS_TEXT.paid}>
        <SectionStack>
          {paid.map((b, i) => {
            const { Icon, tint } = BILL_ICONS[b.category];
            return (
              <RowCard
                key={b.id}
                index={i}
                icon={<Icon />}
                tint={tint}
                title={b.name}
                subtitle={`${BILLS_TEXT.paidOn} ${formatDate(b.paidOn as Date)} · ${b.provider}`}
                trailing={
                  <>
                    <Amount>{formatCurrency(b.amount)}</Amount>
                    <StatusChip status="upcoming" label={BILLS_TEXT.paidChip} />
                  </>
                }
              />
            );
          })}
        </SectionStack>
      </Section>
    </PageContainer>
  );
}

export default Bills;
