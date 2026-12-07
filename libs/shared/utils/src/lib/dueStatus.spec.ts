import { getDueInfo, getDueLabel } from './dueStatus';

const now = new Date(2026, 10, 25, 9, 0);
const day = (offset: number) => new Date(2026, 10, 25 + offset, 18, 0);

describe('getDueInfo', () => {
  it.each([
    [-2, 'overdue'],
    [0, 'today'],
    [1, 'soon'],
    [3, 'soon'],
    [4, 'upcoming'],
  ])('offset %i -> %s', (offset, status) => {
    expect(getDueInfo(day(offset), now).status).toBe(status);
  });
});

describe('getDueLabel', () => {
  it.each([
    [-1, 'Overdue by 1 day'],
    [-3, 'Overdue by 3 days'],
    [0, 'Today'],
    [1, 'Tomorrow'],
    [5, 'In 5 days'],
  ])('offset %i -> %s', (offset, label) => {
    expect(getDueLabel(getDueInfo(day(offset), now))).toBe(label);
  });
});
