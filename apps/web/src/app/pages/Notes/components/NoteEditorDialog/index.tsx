import { useEffect, useState } from 'react';
import { Button, FormControlLabel, Switch, Tooltip, Zoom } from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers';
import CasinoRounded from '@mui/icons-material/CasinoRounded';
import { Sticker } from '@life-ledger/ui';
import {
  NOTE_COLORS,
  NOTE_STICKERS,
  NOTE_TITLE_MAX,
  type Note,
  type NoteInput,
} from '@life-ledger/shared-types';
import { NOTES_TEXT } from '../../../../constants';
import {
  Body,
  ErrorText,
  StickerOption,
  StickerRow,
  StickerLabel,
  ContentInput,
  EditorDialog,
  Footer,
  OptionsRow,
  Swatch,
  Swatches,
  TitleInput,
} from './styles';

const PICKER_DESKTOP_QUERY = '@media (pointer: fine) and (min-height: 900px)';

const EMPTY: NoteInput = {
  title: '',
  content: '',
  color: 'lavender',
  pinned: false,
  reminderAt: null,
  sticker: null,
};

export interface NoteEditorDialogProps {
  open: boolean;
  /** Note being edited; undefined means "create". */
  note?: Note;
  onClose: () => void;
  /** Resolves when the API has saved; rejects to keep the dialog open. */
  onSave: (input: NoteInput) => Promise<unknown>;
}

export function NoteEditorDialog({
  open,
  note,
  onClose,
  onSave,
}: Readonly<NoteEditorDialogProps>) {
  const [draft, setDraft] = useState<NoteInput>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (open) {
      setFailed(false);
      setDraft(
        note
          ? {
              title: note.title,
              content: note.content,
              color: note.color,
              pinned: note.pinned,
              reminderAt: note.reminderAt,
              sticker: note.sticker,
            }
          : EMPTY,
      );
    }
  }, [open, note]);

  const set = <K extends keyof NoteInput>(key: K, value: NoteInput[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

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
      noteColor={draft.color}
      slots={{ transition: Zoom }}
      aria-label={note ? NOTES_TEXT.dialogEdit : NOTES_TEXT.dialogCreate}
    >
      <Body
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
          minRows={5}
          placeholder={NOTES_TEXT.fieldContent}
          value={draft.content}
          onChange={(e) => set('content', e.target.value)}
          inputProps={{ 'aria-label': NOTES_TEXT.fieldContent }}
        />

        <OptionsRow>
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
          <FormControlLabel
            control={
              <Switch
                checked={draft.pinned}
                onChange={(e) => set('pinned', e.target.checked)}
              />
            }
            label={NOTES_TEXT.pin}
          />
        </OptionsRow>

        <StickerLabel>{NOTES_TEXT.fieldSticker}</StickerLabel>
        <StickerRow role="radiogroup" aria-label={NOTES_TEXT.fieldSticker}>
          <Tooltip title={NOTES_TEXT.stickerAuto}>
            <StickerOption
              type="button"
              role="radio"
              aria-checked={draft.sticker == null}
              aria-label={NOTES_TEXT.stickerAuto}
              selected={draft.sticker == null}
              onClick={() => set('sticker', null)}
            >
              <CasinoRounded fontSize="small" />
              <span>{NOTES_TEXT.stickerAutoShort}</span>
            </StickerOption>
          </Tooltip>
          {NOTE_STICKERS.map((k) => (
            <Tooltip key={k} title={k}>
              <StickerOption
                type="button"
                role="radio"
                aria-checked={draft.sticker === k}
                aria-label={k}
                selected={draft.sticker === k}
                onClick={() => set('sticker', k)}
              >
                <Sticker kind={k} color={draft.color} size={26} />
              </StickerOption>
            </Tooltip>
          ))}
        </StickerRow>

        <DateTimePicker
          label={NOTES_TEXT.fieldReminder}
          value={draft.reminderAt ? new Date(draft.reminderAt) : null}
          onChange={(d) =>
            set(
              'reminderAt',
              d && !Number.isNaN(d.getTime()) ? d.toISOString() : null,
            )
          }
          disablePast
          // The dropdown needs ~460px below the field. In short windows, open the
          // picker as its own centred dialog instead, so it never falls off-screen.
          desktopModeMediaQuery={PICKER_DESKTOP_QUERY}
          slotProps={{
            field: { clearable: true },
            textField: { size: 'small' },
          }}
        />
      </Body>

      <Footer>
        <Button onClick={onClose}>{NOTES_TEXT.cancel}</Button>
        {failed && <ErrorText role="alert">{NOTES_TEXT.saveFailed}</ErrorText>}
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!canSave || saving}
        >
          {NOTES_TEXT.save}
        </Button>
      </Footer>
    </EditorDialog>
  );
}

export default NoteEditorDialog;
