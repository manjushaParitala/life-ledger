import { screen } from '@testing-library/react';
import { addDays } from 'date-fns';
import { renderWithTheme } from '../../utils/renderWithTheme';
import { DueCard } from '.';

describe('DueCard', () => {
  it('shows title, category, amount and an overdue label', () => {
    renderWithTheme(
      <DueCard
        title="Electricity bill"
        category="Bills"
        amount={1840}
        due={addDays(new Date(), -2)}
      />,
    );
    expect(screen.getByText('Electricity bill')).toBeTruthy();
    expect(screen.getByText('Bills')).toBeTruthy();
    expect(screen.getByText(/₹1,840/)).toBeTruthy();
    expect(screen.getByText('Overdue by 2 days')).toBeTruthy();
  });

  it('omits the amount when not given', () => {
    renderWithTheme(
      <DueCard
        title="Dentist"
        category="Health"
        due={addDays(new Date(), 5)}
      />,
    );
    expect(screen.queryByText(/₹/)).toBeNull();
    expect(screen.getByText('In 5 days')).toBeTruthy();
  });
});
