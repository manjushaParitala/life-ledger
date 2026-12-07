import { addDays } from 'date-fns';

export interface DueItem {
  id: string;
  title: string;
  category: string;
  due: Date;
  amount?: number;
}

// Sample data until the API exists. Dates are relative so the demo always looks live.
export const getMockDueItems = (today = new Date()): DueItem[] => [
  {
    id: '1',
    title: 'Electricity bill',
    category: 'Bills',
    amount: 1840,
    due: addDays(today, -1),
  },
  {
    id: '2',
    title: 'Netflix',
    category: 'Subscriptions',
    amount: 649,
    due: addDays(today, 2),
  },
  {
    id: '3',
    title: 'Car insurance renewal',
    category: 'Vehicles',
    due: addDays(today, 6),
  },
  {
    id: '4',
    title: 'Dentist follow-up',
    category: 'Health',
    due: addDays(today, 12),
  },
];
