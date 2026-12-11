import { format } from 'date-fns';
import { apiClient } from './apiClient';
import { expensesApi } from './expensesApi';
import { notesApi } from './notesApi';
import { tasksApi } from './tasksApi';

/** GET /health: resolves when the API and its database are up. */
export const checkApiHealth = () =>
  apiClient.get('/health').then(() => true as const);

/** Fetch every module's data and download it as one JSON file. */
export async function downloadBackup(): Promise<void> {
  const [tasks, notes, expenses] = await Promise.all([
    tasksApi.list(),
    notesApi.list(),
    expensesApi.list(), // no month = all expenses
  ]);
  const backup = {
    app: 'LifeLedger',
    exportedAt: new Date().toISOString(),
    tasks,
    notes,
    expenses,
  };
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = `life-ledger-backup-${format(new Date(), 'yyyy-MM-dd')}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
