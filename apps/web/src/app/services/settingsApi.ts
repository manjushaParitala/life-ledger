import type { UserSettings } from '@life-ledger/shared-types';
import { apiClient } from './apiClient';

export const settingsApi = {
  get: () => apiClient.get<UserSettings>('/settings').then((r) => r.data),
  update: (patch: Partial<UserSettings>) =>
    apiClient.patch<UserSettings>('/settings', patch).then((r) => r.data),
};
