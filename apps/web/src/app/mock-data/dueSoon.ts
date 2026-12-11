import { differenceInCalendarDays } from 'date-fns';
import { getMockBills } from './bills';
import { getMockDocuments } from './documents';
import { getMockAppointments, getMockCheckups } from './health';
import { getMockVehicles } from './vehicles';

export interface DueItem {
  id: string;
  title: string;
  category: string;
  due: Date;
  amount?: number;
}

/** Look this many days ahead on the dashboard. */
export const DUE_SOON_HORIZON_DAYS = 14;

/** Everything due across modules (unpaid bills, renewals, expiries, appointments), soonest first. */
export function getDueSoon(
  today = new Date(),
  horizonDays = DUE_SOON_HORIZON_DAYS,
): DueItem[] {
  const items: DueItem[] = [
    ...getMockBills(today)
      .filter((b) => !b.paidOn)
      .map((b) => ({
        id: b.id,
        title: b.name,
        category: 'Bills',
        due: b.due,
        amount: b.amount,
      })),
    ...getMockVehicles(today).flatMap((v) =>
      v.renewals.map((r) => ({
        id: `${v.id}-${r.label}`,
        title: `${v.name}: ${r.label}`,
        category: 'Vehicles',
        due: r.due,
      })),
    ),
    ...getMockDocuments(today)
      .filter((d) => d.expires)
      .map((d) => ({
        id: d.id,
        title: `${d.name} expires`,
        category: 'Documents',
        due: d.expires as Date,
      })),
    ...getMockAppointments(today).map((a) => ({
      id: a.id,
      title: `${a.doctor} (${a.speciality})`,
      category: 'Health',
      due: a.when,
    })),
    ...getMockCheckups(today).map((c) => ({
      id: c.id,
      title: `${c.name}: ${c.person}`,
      category: 'Health',
      due: c.due,
    })),
  ];
  return items
    .filter((i) => differenceInCalendarDays(i.due, today) <= horizonDays)
    .sort((a, b) => a.due.getTime() - b.due.getTime());
}
