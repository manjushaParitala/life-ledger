import '@fontsource-variable/nunito';
import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import * as ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { enIN } from 'date-fns/locale';
import App from './app/app';
import { SettingsProvider } from './app/settings/SettingsContext';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enIN}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </LocalizationProvider>
      </SettingsProvider>
    </QueryClientProvider>
  </StrictMode>,
);
