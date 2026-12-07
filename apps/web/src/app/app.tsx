import { Route, Routes } from 'react-router-dom';
import { AppShell } from './layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { ComingSoon } from './pages/ComingSoon';
import { Notes } from './pages/Notes';
import { COMING_SOON_TEXT, NAV_ITEMS, ROUTES } from './constants';
import { getMockDueItems } from './mock-data/dueItems';

export function App() {
  return (
    <AppShell notificationCount={getMockDueItems().length}>
      <Routes>
        <Route path={ROUTES.home} element={<Dashboard />} />
        <Route path={ROUTES.notes} element={<Notes />} />
        {NAV_ITEMS.filter(
          (n) => n.path !== ROUTES.home && n.path !== ROUTES.notes,
        ).map((n) => (
          <Route
            key={n.path}
            path={n.path}
            element={<ComingSoon title={n.label} />}
          />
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
