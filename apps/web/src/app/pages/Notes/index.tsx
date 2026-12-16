import { useMemo, useState, type FormEvent } from 'react';
import { Button } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import SearchRounded from '@mui/icons-material/SearchRounded';
import { EmptyState } from '@life-ledger/ui';
import type { Note, NoteInput } from '@life-ledger/shared-types';
import { NOTES_TEXT } from '../../constants';
import { useNotes } from '../../hooks/useNotes';
import { useSettings } from '../../settings/SettingsContext';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { NoteCard } from './components/NoteCard';
import { NoteEditorDialog } from './components/NoteEditorDialog';
import { NoteSkeletons } from './components/NoteSkeleton';
import {
  Board,
  ChipRow,
  FilterChip,
  Header,
  Heading,
  NewButton,
  Page,
  SearchBox,
  SearchButton,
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

/** Search runs on the server; the filter chips narrow what it returned. */
const matches = (note: Note, filter: Filter) =>
  (filter !== 'pinned' || note.pinned) &&
  (filter !== 'reminders' || !!note.reminderAt);

export function Notes() {
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  /** Search runs only on submit (icon click or Enter), not while typing. */
  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearch(query.trim());
  };
  /** Emptying the box shows every note again without needing a click. */
  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (!value.trim()) setSearch('');
  };

  const {
    notes,
    isLoading,
    isError,
    retry,
    create,
    update,
    remove,
    togglePin,
  } = useNotes(search);
  const [filter, setFilter] = useState<Filter>('all');
  const [editor, setEditor] = useState<{ open: boolean; note?: Note }>({
    open: false,
  });
  const [freshId, setFreshId] = useState<string | null>(null);
  const { celebrations, confirmDelete } = useSettings().settings;
  /** Note awaiting "Are you sure?", with the answer's resolver. */
  const [pending, setPending] = useState<{
    note: Note;
    answer: (ok: boolean) => void;
  } | null>(null);
  const askToDelete = (note: Note) =>
    new Promise<boolean>((resolve) => setPending({ note, answer: resolve }));
  const answer = (ok: boolean) => {
    pending?.answer(ok);
    setPending(null);
  };

  const visible = useMemo(
    () => notes.filter((n) => matches(n, filter)),
    [notes, filter],
  );
  const ready = !isLoading && !isError;
  // Keep the toolbar up while searching, even with no matches, so it can be cleared.
  const hasNotes = notes.length > 0 || search !== '';

  const handleSave = async (input: Partial<NoteInput>) => {
    if (editor.note) return update(editor.note.id, input);
    const created = await create({
      title: '',
      content: '',
      pinned: false,
      ...input,
    });
    if (!celebrations) return created;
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

      {ready && hasNotes && (
        <Toolbar>
          <SearchBox role="search" onSubmit={handleSearch}>
            <SearchInput
              placeholder={NOTES_TEXT.searchPlaceholder}
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              inputProps={{ 'aria-label': NOTES_TEXT.searchPlaceholder }}
            />
            <SearchButton
              type="submit"
              size="small"
              aria-label={NOTES_TEXT.searchSubmit}
            >
              <SearchRounded fontSize="small" />
            </SearchButton>
          </SearchBox>
          <ChipRow>
            {FILTERS.map((f) => (
              <FilterChip
                key={f.key}
                label={f.label}
                active={filter === f.key}
                onClick={() => setFilter(f.key)}
              />
            ))}
          </ChipRow>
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
      {ready && !hasNotes && (
        <EmptyState
          title={NOTES_TEXT.emptyTitle}
          message={NOTES_TEXT.emptyMessage}
        />
      )}
      {ready && hasNotes && visible.length === 0 && (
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
            confirmDelete={confirmDelete ? askToDelete : undefined}
          />
        ))}
      </Board>

      <NoteEditorDialog
        open={editor.open}
        note={editor.note}
        onClose={() => setEditor((e) => ({ ...e, open: false }))}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={!!pending}
        title={NOTES_TEXT.confirmDeleteTitle}
        message={NOTES_TEXT.confirmDeleteMessage(pending?.note.title ?? '')}
        confirmLabel={NOTES_TEXT.confirmDeleteYes}
        cancelLabel={NOTES_TEXT.confirmDeleteNo}
        onConfirm={() => answer(true)}
        onCancel={() => answer(false)}
      />
    </Page>
  );
}

export default Notes;
