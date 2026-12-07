import { useMemo, useState } from 'react';
import { Button } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import SearchRounded from '@mui/icons-material/SearchRounded';
import { EmptyState } from '@life-ledger/ui';
import type { Note, NoteInput } from '@life-ledger/shared-types';
import { NOTES_TEXT } from '../../constants';
import { useNotes } from '../../hooks/useNotes';
import { NoteCard } from './components/NoteCard';
import { NoteEditorDialog } from './components/NoteEditorDialog';
import { NoteSkeletons } from './components/NoteSkeleton';
import {
  Board,
  FilterChip,
  Header,
  Heading,
  NewButton,
  Page,
  SearchBox,
  SearchInput,
  Subtitle,
  Toolbar,
} from './styles';

type Filter = 'all' | 'pinned' | 'reminders';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: NOTES_TEXT.filterAll },
  { key: 'pinned', label: NOTES_TEXT.filterPinned },
  { key: 'reminders', label: NOTES_TEXT.filterReminders },
];

/** How long a new note keeps its sparkle/glow. */
const FRESH_MS = 3000;

const matches = (note: Note, query: string, filter: Filter) => {
  if (filter === 'pinned' && !note.pinned) return false;
  if (filter === 'reminders' && !note.reminderAt) return false;
  const q = query.trim().toLowerCase();
  return !q || `${note.title} ${note.content}`.toLowerCase().includes(q);
};

export function Notes() {
  const {
    notes,
    isLoading,
    isError,
    retry,
    create,
    update,
    remove,
    togglePin,
  } = useNotes();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [editor, setEditor] = useState<{ open: boolean; note?: Note }>({
    open: false,
  });
  const [freshId, setFreshId] = useState<string | null>(null);

  const visible = useMemo(
    () => notes.filter((n) => matches(n, query, filter)),
    [notes, query, filter],
  );
  const ready = !isLoading && !isError;

  const handleSave = async (input: Partial<NoteInput>) => {
    if (editor.note) return update(editor.note.id, input);
    const created = await create({
      title: '',
      content: '',
      pinned: false,
      ...input,
    });
    setFreshId(created.id);
    window.setTimeout(
      () => setFreshId((id) => (id === created.id ? null : id)),
      FRESH_MS,
    );
    return created;
  };

  return (
    <Page>
      <Header>
        <div>
          <Heading variant="h1">{NOTES_TEXT.title}</Heading>
          <Subtitle>{NOTES_TEXT.subtitle}</Subtitle>
        </div>
        <NewButton
          variant="contained"
          startIcon={<AddRounded />}
          beckon={ready && notes.length === 0}
          onClick={() => setEditor({ open: true })}
        >
          {NOTES_TEXT.newNote}
        </NewButton>
      </Header>

      {ready && notes.length > 0 && (
        <Toolbar>
          <SearchBox>
            <SearchRounded fontSize="small" />
            <SearchInput
              placeholder={NOTES_TEXT.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              inputProps={{ 'aria-label': NOTES_TEXT.searchPlaceholder }}
            />
          </SearchBox>
          {FILTERS.map((f) => (
            <FilterChip
              key={f.key}
              label={f.label}
              active={filter === f.key}
              onClick={() => setFilter(f.key)}
            />
          ))}
        </Toolbar>
      )}

      {isError && (
        <EmptyState
          title={NOTES_TEXT.loadFailedTitle}
          message={NOTES_TEXT.loadFailedMessage}
          action={
            <Button variant="contained" onClick={() => retry()}>
              {NOTES_TEXT.retry}
            </Button>
          }
        />
      )}
      {ready && notes.length === 0 && (
        <EmptyState
          title={NOTES_TEXT.emptyTitle}
          message={NOTES_TEXT.emptyMessage}
        />
      )}
      {ready && notes.length > 0 && visible.length === 0 && (
        <EmptyState
          title={NOTES_TEXT.noMatchTitle}
          message={NOTES_TEXT.noMatchMessage}
        />
      )}

      <Board aria-busy={isLoading}>
        {isLoading && <NoteSkeletons />}
        {visible.map((note, index) => (
          <NoteCard
            key={note.id}
            note={note}
            index={index}
            fresh={note.id === freshId}
            onOpen={(n) => setEditor({ open: true, note: n })}
            onTogglePin={togglePin}
            onDelete={remove}
          />
        ))}
      </Board>

      <NoteEditorDialog
        open={editor.open}
        note={editor.note}
        onClose={() => setEditor((e) => ({ ...e, open: false }))}
        onSave={handleSave}
      />
    </Page>
  );
}

export default Notes;
