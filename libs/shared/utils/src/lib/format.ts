import { format } from 'date-fns';

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** 1840 -> "₹1,840", 125000 -> "₹1,25,000" (Indian digit grouping). */
export const formatCurrency = (amount: number): string => inr.format(amount);

/** Display format used across the app: "25 Nov 2026". */
export const formatDate = (date: Date): string => format(date, 'dd MMM yyyy');

/** Time-of-day greeting for the dashboard. */
export function getGreeting(now: Date = new Date()): string {
  const h = now.getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}
