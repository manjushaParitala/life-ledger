import type { Note, NoteInput } from '@life-ledger/shared-types';
import { apiClient } from './apiClient';

export const notesApi = {
  list: (search?: string) =>
    apiClient
      .get<Note[]>('/notes', { params: search ? { search } : undefined })
      .then((r) => r.data),
  create: (input: NoteInput) =>
    apiClient.post<Note>('/notes', input).then((r) => r.data),
  update: (id: string, input: Partial<NoteInput>) =>
    apiClient.patch<Note>(`/notes/${id}`, input).then((r) => r.data),
  remove: (id: string) =>
    apiClient.delete<void>(`/notes/${id}`).then(() => undefined),
};
