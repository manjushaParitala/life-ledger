import { screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { renderWithTheme } from '@life-ledger/ui/testing';
import App from './app';

const renderApp = () =>
  renderWithTheme(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

describe('App', () => {
  it('renders the shell with navigation', () => {
    renderApp();
    expect(screen.getAllByText('Bills').length).toBeGreaterThan(0);
  });

  it('shows the dashboard greeting', () => {
    renderApp();
    expect(screen.getByText(/Good (morning|afternoon|evening)/i)).toBeTruthy();
  });
});
