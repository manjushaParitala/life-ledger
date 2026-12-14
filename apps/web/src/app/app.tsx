import type { ReactElement } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from './layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Expenses } from './pages/Expenses';
import { Tasks } from './pages/Tasks';
import { Notes } from './pages/Notes';
import { Settings } from './pages/Settings';
import { ComingSoon } from './pages/ComingSoon';
import { Workbench } from './pages/Workbench';
import { COMING_SOON_TEXT, NAV_ITEMS, ROUTES } from './constants';

const PAGES: Record<string, ReactElement> = {
  [ROUTES.home]: <Dashboard />,
  [ROUTES.expenses]: <Expenses />,
  [ROUTES.tasks]: <Tasks />,
  [ROUTES.notes]: <Notes />,
  [ROUTES.settings]: <Settings />,
  // Modules still being built show the workbench page.
  ...Object.fromEntries(
    NAV_ITEMS.filter((i) => i.soon).map((i) => [
      i.path,
      <Workbench key={i.path} path={i.path} />,
    ]),
  ),
};

export function App() {
  return (
    <AppShell>
      <Routes>
        {Object.entries(PAGES).map(([path, element]) => (
          <Route key={path} path={path} element={element} />
        ))}
        <Route
          path="*"
          element={<ComingSoon title={COMING_SOON_TEXT.notFoundTitle} />}
        />
      </Routes>
    </AppShell>
  );
}

export default App;
