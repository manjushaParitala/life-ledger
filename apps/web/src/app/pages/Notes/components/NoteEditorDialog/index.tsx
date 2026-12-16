import { useEffect, useState } from 'react';
import { Tooltip, Zoom } from '@mui/material';
import { MobileDateTimePicker } from '@mui/x-date-pickers';
import CloseRounded from '@mui/icons-material/CloseRounded';
import PushPinRounded from '@mui/icons-material/PushPinRounded';
import PushPinOutlined from '@mui/icons-material/PushPinOutlined';
import { Pill, Sticker } from '@life-ledger/ui';
import {
  NOTE_COLORS,
  NOTE_TITLE_MAX,
  type Note,
  type NoteInput,
} from '@life-ledger/shared-types';
import { NOTES_TEXT } from '../../../../constants';
import { ReminderField } from './ReminderField';
import {
  CancelButton,
  CloseButton,
  ContentInput,
  Divider,
  EditorDialog,
  ErrorText,
  Footer,
  Header,
  HeaderTitle,
  SaveButton,
  Sheet,
  Swatch,
  Swatches,
  TitleInput,
  Toolbar,
} from './styles';

/** Sticker is always random; colour is random unless the user picks one. */
type Draft = Pick<
  NoteInput,
  'title' | 'content' | 'reminderAt' | 'color' | 'pinned'
>;

const EMPTY: Draft = {
  title: '',
  content: '',
  pinned: false,
  reminderAt: null,
};

export interface NoteEditorDialogProps {
  open: boolean;
  /** Note being edited; undefined means "create". */
  note?: Note;
  onClose: () => void;
  /** Resolves when the API has saved; rejects to keep the dialog open. */
  onSave: (input: Draft) => Promise<unknown>;
  /** Prefill for a new note, e.g. from a voice command. */
  initial?: Partial<Draft>;
}

export function NoteEditorDialog({
  open,
  note,
  onClose,
  onSave,
  initial,
}: Readonly<NoteEditorDialogProps>) {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    setFailed(false);
    setDraft(
      note
        ? {
            title: note.title,
            content: note.content,
            color: note.color,
            pinned: note.pinned,
            reminderAt: note.reminderAt,
          }
        : { ...EMPTY, ...initial },
    );
  }, [open, note, initial]);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const color = draft.color ?? 'lavender';
  const canSave = draft.title.trim() !== '' || draft.content.trim() !== '';

  const handleSave = async () => {
    if (!canSave || saving) return;
    setSaving(true);
    setFailed(false);
    try {
      await onSave({
        ...draft,
        title: draft.title.trim(),
        content: draft.content.trim(),
      });
      onClose();
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <EditorDialog
      open={open}
      onClose={onClose}
      noteColor={color}
      slots={{ transition: Zoom }}
      aria-labelledby="note-editor-title"
    >
      <Header>
        <Sticker kind="buddy" color={color} size={30} />
        <HeaderTitle id="note-editor-title">
          {note ? NOTES_TEXT.dialogEdit : NOTES_TEXT.dialogCreate}
        </HeaderTitle>
        <CloseButton
          size="small"
          aria-label={NOTES_TEXT.cancel}
          onClick={onClose}
        >
          <CloseRounded fontSize="small" />
        </CloseButton>
      </Header>

      <Sheet
        noteColor={color}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSave();
        }}
      >
        <TitleInput
          autoFocus
          placeholder={NOTES_TEXT.fieldTitle}
          value={draft.title}
          onChange={(e) => set('title', e.target.value)}
          inputProps={{
            'aria-label': NOTES_TEXT.fieldTitle,
            maxLength: NOTE_TITLE_MAX,
          }}
        />
        <ContentInput
          multiline
          minRows={4}
          maxRows={8}
          noteColor={color}
          placeholder={NOTES_TEXT.fieldContent}
          value={draft.content}
          onChange={(e) => set('content', e.target.value)}
          inputProps={{ 'aria-label': NOTES_TEXT.fieldContent }}
        />
      </Sheet>

      <Toolbar>
        <Swatches role="radiogroup" aria-label={NOTES_TEXT.fieldColor}>
          {NOTE_COLORS.map((c) => (
            <Tooltip key={c} title={c}>
              <Swatch
                type="button"
                role="radio"
                aria-checked={draft.color === c}
                aria-label={c}
                noteColor={c}
                selected={draft.color === c}
                onClick={() => set('color', c)}
              />
            </Tooltip>
          ))}
        </Swatches>
        <Divider aria-hidden />
        <MobileDateTimePicker
          value={draft.reminderAt ? new Date(draft.reminderAt) : null}
          onChange={(d) =>
            set(
              'reminderAt',
              d && !Number.isNaN(d.getTime()) ? d.toISOString() : null,
            )
          }
          disablePast
          slots={{ field: ReminderField }}
        />
        <Pill
          type="button"
          active={draft.pinned}
          aria-pressed={draft.pinned}
          onClick={() => set('pinned', !draft.pinned)}
        >
          {draft.pinned ? <PushPinRounded /> : <PushPinOutlined />}
          {draft.pinned ? NOTES_TEXT.pinned : NOTES_TEXT.pinShort}
        </Pill>
      </Toolbar>

      <Footer>
        {failed && <ErrorText role="alert">{NOTES_TEXT.saveFailed}</ErrorText>}
        <CancelButton onClick={onClose}>{NOTES_TEXT.cancel}</CancelButton>
        <SaveButton
          variant="contained"
          onClick={handleSave}
          disabled={!canSave || saving}
        >
          {NOTES_TEXT.save}
        </SaveButton>
      </Footer>
    </EditorDialog>
  );
}

export default NoteEditorDialog;
