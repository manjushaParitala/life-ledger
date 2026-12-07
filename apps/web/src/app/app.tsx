import type { ReactElement } from 'react';
import { Route, Routes } from 'react-router-dom';
import { differenceInCalendarDays } from 'date-fns';
import { AppShell } from './layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Bills } from './pages/Bills';
import { Expenses } from './pages/Expenses';
import { Documents } from './pages/Documents';
import { Vehicles } from './pages/Vehicles';
import { Health } from './pages/Health';
import { Tasks } from './pages/Tasks';
import { Notes } from './pages/Notes';
import { ComingSoon } from './pages/ComingSoon';
import { COMING_SOON_TEXT, ROUTES } from './constants';
import { getDueSoon } from './mock-data/dueSoon';

const PAGES: Record<string, ReactElement> = {
  [ROUTES.home]: <Dashboard />,
  [ROUTES.bills]: <Bills />,
  [ROUTES.expenses]: <Expenses />,
  [ROUTES.documents]: <Documents />,
  [ROUTES.vehicles]: <Vehicles />,
  [ROUTES.health]: <Health />,
  [ROUTES.tasks]: <Tasks />,
  [ROUTES.notes]: <Notes />,
};

/** Bell count: anything overdue or due within 3 days. */
const BELL_WINDOW_DAYS = 3;

export function App() {
  const today = new Date();
  const bellCount = getDueSoon(today).filter(
    (i) => differenceInCalendarDays(i.due, today) <= BELL_WINDOW_DAYS,
  ).length;

  return (
    <AppShell notificationCount={bellCount}>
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
