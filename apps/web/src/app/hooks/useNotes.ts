import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Note, NoteInput } from '@life-ledger/shared-types';
import { notesApi } from '../services/notesApi';

export const NOTES_QUERY_KEY = ['notes'] as const;

/** Pinned first, then most recently updated (matches the API's order). */
const byPinnedThenRecent = (a: Note, b: Note) =>
  Number(b.pinned) - Number(a.pinned) || b.updatedAt.localeCompare(a.updatedAt);

/**
 * Notes from the API via React Query. Pin, edit and delete update the cache
 * optimistically, so the UI reacts instantly, and roll back if the API fails.
 */
export function useNotes() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: NOTES_QUERY_KEY, queryFn: notesApi.list });

  /** Apply a local change now; return a rollback for onError. */
  const optimistic = async (change: (notes: Note[]) => Note[]) => {
    await queryClient.cancelQueries({ queryKey: NOTES_QUERY_KEY });
    const previous = queryClient.getQueryData<Note[]>(NOTES_QUERY_KEY);
    queryClient.setQueryData<Note[]>(NOTES_QUERY_KEY, (notes = []) =>
      change(notes),
    );
    return { previous };
  };
  const rollback = (_e: unknown, _v: unknown, ctx?: { previous?: Note[] }) =>
    queryClient.setQueryData(NOTES_QUERY_KEY, ctx?.previous);
  const refetch = () =>
    queryClient.invalidateQueries({ queryKey: NOTES_QUERY_KEY });

  const createMutation = useMutation({
    mutationFn: notesApi.create,
    onSuccess: (note) =>
      queryClient.setQueryData<Note[]>(NOTES_QUERY_KEY, (notes = []) => [
        note,
        ...notes,
      ]),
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
