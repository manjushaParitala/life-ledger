import { formatCurrency, formatDate, getGreeting } from './format';

describe('format', () => {
  it('formats INR with Indian grouping', () => {
    expect(formatCurrency(125000)).toBe('₹1,25,000');
  });
  it('formats dates as dd MMM yyyy', () => {
    expect(formatDate(new Date(2026, 10, 5))).toBe('05 Nov 2026');
  });
  it.each([
    [8, 'Good morning'],
    [14, 'Good afternoon'],
    [20, 'Good evening'],
  ])('hour %i -> %s', (h, g) => {
    expect(getGreeting(new Date(2026, 0, 1, h))).toBe(g);
  });
});
