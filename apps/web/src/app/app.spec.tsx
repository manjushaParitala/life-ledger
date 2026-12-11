import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './app';
import { SettingsProvider } from './settings/SettingsContext';

// Same providers as main.tsx; queries never resolve here, which is fine for the shell.
const renderApp = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <SettingsProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </SettingsProvider>
    </QueryClientProvider>,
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
