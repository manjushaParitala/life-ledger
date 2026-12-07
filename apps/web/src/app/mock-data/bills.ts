import { addDays, subDays } from 'date-fns';

export type BillCategory =
  'utility' | 'subscription' | 'card' | 'rent' | 'insurance' | 'loan';

export interface Bill {
  id: string;
  name: string;
  provider: string;
  category: BillCategory;
  amount: number;
  due: Date;
  /** Recurs every month unless noted. */
  frequency: 'monthly' | 'yearly' | 'quarterly';
  paidOn?: Date;
}

export const getMockBills = (today = new Date()): Bill[] => [
  {
    id: 'b1',
    name: 'Electricity',
    provider: 'BESCOM',
    category: 'utility',
    amount: 1840,
    due: subDays(today, 1),
    frequency: 'monthly',
  },
  {
    id: 'b2',
    name: 'Netflix',
    provider: 'Netflix',
    category: 'subscription',
    amount: 649,
    due: addDays(today, 2),
    frequency: 'monthly',
  },
  {
    id: 'b3',
    name: 'HDFC credit card',
    provider: 'HDFC Bank',
    category: 'card',
    amount: 23450,
    due: addDays(today, 5),
    frequency: 'monthly',
  },
  {
    id: 'b4',
    name: 'House rent',
    provider: 'Mr. Prakash',
    category: 'rent',
    amount: 28000,
    due: addDays(today, 6),
    frequency: 'monthly',
  },
  {
    id: 'b5',
    name: 'Airtel fibre',
    provider: 'Airtel',
    category: 'utility',
    amount: 1179,
    due: addDays(today, 9),
    frequency: 'monthly',
  },
  {
    id: 'b6',
    name: 'Jio postpaid',
    provider: 'Jio',
    category: 'utility',
    amount: 599,
    due: addDays(today, 12),
    frequency: 'monthly',
  },
  {
    id: 'b7',
    name: 'Car loan EMI',
    provider: 'SBI',
    category: 'loan',
    amount: 14250,
    due: addDays(today, 15),
    frequency: 'monthly',
  },
  {
    id: 'b8',
    name: 'Health insurance',
    provider: 'Star Health',
    category: 'insurance',
    amount: 18600,
    due: addDays(today, 40),
    frequency: 'yearly',
  },
  {
    id: 'b9',
    name: 'Spotify',
    provider: 'Spotify',
    category: 'subscription',
    amount: 119,
    due: subDays(today, 8),
    frequency: 'monthly',
    paidOn: subDays(today, 9),
  },
  {
    id: 'b10',
    name: 'Water bill',
    provider: 'BWSSB',
    category: 'utility',
    amount: 420,
    due: subDays(today, 5),
    frequency: 'monthly',
    paidOn: subDays(today, 6),
  },
  {
    id: 'b11',
    name: 'Gas cylinder',
    provider: 'Indane',
    category: 'utility',
    amount: 905,
    due: subDays(today, 3),
    frequency: 'monthly',
    paidOn: subDays(today, 3),
  },
];
