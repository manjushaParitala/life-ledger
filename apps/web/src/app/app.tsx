import type { ReactElement } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from './layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Bills } from './pages/Bills';
import { Expenses } from './pages/Expenses';
import { Documents } from './pages/Documents';
import { Vehicles } from './pages/Vehicles';
import { Health } from './pages/Health';
import { Tasks } from './pages/Tasks';
import { Notes } from './pages/Notes';
import { Settings } from './pages/Settings';
import { ComingSoon } from './pages/ComingSoon';
import { COMING_SOON_TEXT, ROUTES } from './constants';

const PAGES: Record<string, ReactElement> = {
  [ROUTES.home]: <Dashboard />,
  [ROUTES.bills]: <Bills />,
  [ROUTES.expenses]: <Expenses />,
  [ROUTES.documents]: <Documents />,
  [ROUTES.vehicles]: <Vehicles />,
  [ROUTES.health]: <Health />,
  [ROUTES.tasks]: <Tasks />,
  [ROUTES.notes]: <Notes />,
  [ROUTES.settings]: <Settings />,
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
