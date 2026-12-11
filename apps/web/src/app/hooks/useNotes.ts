import { useMemo } from 'react';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import type { Note, NoteInput } from '@life-ledger/shared-types';
import { notesApi } from '../services/notesApi';

export const NOTES_QUERY_KEY = ['notes'] as const;

/** Pinned first, then most recently updated (matches the API's order). */
const byPinnedThenRecent = (a: Note, b: Note) =>
  Number(b.pinned) - Number(a.pinned) || b.updatedAt.localeCompare(a.updatedAt);

/**
 * Notes from the API via React Query. Pin, edit and delete update the cache
 * optimistically, so the UI reacts instantly, and roll back if the API fails.
 * `search` is matched on the server; each term is cached under its own key,
 * so local changes are applied to every cached ['notes', ...] list.
 */
export function useNotes(search = '') {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: [...NOTES_QUERY_KEY, search],
    queryFn: () => notesApi.list(search || undefined),
    placeholderData: keepPreviousData,
  });

  /** Apply a local change now; return a rollback for onError. */
  const optimistic = async (change: (notes: Note[]) => Note[]) => {
    await queryClient.cancelQueries({ queryKey: NOTES_QUERY_KEY });
    const previous = queryClient.getQueriesData<Note[]>({
      queryKey: NOTES_QUERY_KEY,
    });
    queryClient.setQueriesData<Note[]>(
      { queryKey: NOTES_QUERY_KEY },
      (notes) => (notes ? change(notes) : notes),
    );
    return { previous };
  };
  type Snapshot = { previous?: [readonly unknown[], Note[] | undefined][] };
  const rollback = (_e: unknown, _v: unknown, ctx?: Snapshot) =>
    ctx?.previous?.forEach(([key, data]) =>
      queryClient.setQueryData(key, data),
    );
  const refetch = () =>
    queryClient.invalidateQueries({ queryKey: NOTES_QUERY_KEY });

  const createMutation = useMutation({
    mutationFn: notesApi.create,
    onSuccess: (note) =>
      queryClient.setQueriesData<Note[]>(
        { queryKey: NOTES_QUERY_KEY },
        (notes) => (notes ? [note, ...notes] : notes),
      ),
    onSettled: refetch,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<NoteInput> }) =>
      notesApi.update(id, input),
    onMutate: ({ id, input }) =>
      optimistic((notes) =>
        notes.map((n) =>
          n.id === id
            ? {
                ...n,
                ...input,
                reminderAt:
                  input.reminderAt === undefined
                    ? n.reminderAt
                    : input.reminderAt,
                updatedAt: new Date().toISOString(),
              }
            : n,
        ),
      ),
    onError: rollback,
    onSettled: refetch,
  });

  const removeMutation = useMutation({
    mutationFn: notesApi.remove,
    onMutate: (id) => optimistic((notes) => notes.filter((n) => n.id !== id)),
    onError: rollback,
    onSettled: refetch,
  });

  const notes = useMemo(
    () => [...(query.data ?? [])].sort(byPinnedThenRecent),
    [query.data],
  );

  return {
    notes,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
    isSaving: createMutation.isPending || updateMutation.isPending,
    create: (input: NoteInput) => createMutation.mutateAsync(input),
    update: (id: string, input: Partial<NoteInput>) =>
      updateMutation.mutateAsync({ id, input }),
    remove: (id: string) => removeMutation.mutate(id),
    togglePin: (id: string) => {
      const note = notes.find((n) => n.id === id);
      if (note) updateMutation.mutate({ id, input: { pinned: !note.pinned } });
    },
  };
}
