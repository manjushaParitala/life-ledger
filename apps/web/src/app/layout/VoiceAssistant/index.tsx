import { useState, useCallback } from 'react';
import { isAxiosError } from 'axios';
import { format } from 'date-fns';
import { Button, CircularProgress, IconButton, TextField } from '@mui/material';
import MicRounded from '@mui/icons-material/MicRounded';
import StopRounded from '@mui/icons-material/StopRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import type {
  ExpenseInput,
  NoteInput,
  TaskInput,
  VoiceDraft,
} from '@life-ledger/shared-types';
import { VOICE_TEXT_MAX } from '@life-ledger/shared-types';
import { VOICE_TEXT } from '../../constants';
import { useSpeech } from '../../hooks/useSpeech';
import { useDraggable } from '../../hooks/useDraggable';
import { useSettings } from '../../settings/SettingsContext';
import { useTasks } from '../../hooks/useTasks';
import { useNotes } from '../../hooks/useNotes';
import { useExpenses } from '../../hooks/useExpenses';
import { voiceApi } from '../../services/voiceApi';
import { TaskDialog } from '../../pages/Tasks/components/TaskDialog';
import { ExpenseDialog } from '../../pages/Expenses/components/ExpenseDialog';
import { NoteEditorDialog } from '../../pages/Notes/components/NoteEditorDialog';
import {
  Actions,
  Bars,
  ErrorText,
  Example,
  Examples,
  Head,
  Hint,
  Interim,
  MicButton,
  MicWrap,
  Panel,
  Ring,
  VoiceFab,
} from './styles';

/** Fab size in px, for keeping it on screen while dragging. */
const FAB_SIZE = 56;
/** Height of the top app bar; the mic stays below it. */
const APP_BAR_HEIGHT = 64;

type Ready = Exclude<VoiceDraft, { kind: 'unknown' }>;

const micMessage = (code: string) => {
  if (code === 'aborted') return null; // we stopped it ourselves
  if (code === 'not-allowed' || code === 'service-not-allowed')
    return VOICE_TEXT.micDenied;
  return VOICE_TEXT.mic[code] ?? VOICE_TEXT.micOther(code);
};

const errorMessage = (err: unknown) => {
  if (isAxiosError(err) && typeof err.response?.data?.message === 'string')
    return err.response.data.message as string;
  return VOICE_TEXT.failed;
};

/**
 * Speak a command ("add a task to ... tomorrow"), Claude turns it into a
 * draft, and the matching dialog opens prefilled for you to check and save.
 */
export function VoiceAssistant() {
  const speech = useSpeech();
  const { settings, update } = useSettings();
  const saveFab = useCallback(
    (voiceFab: { x: number; y: number }) => update({ voiceFab }),
    [update],
  );
  const drag = useDraggable(FAB_SIZE, {
    saved: settings.voiceFab,
    onSave: saveFab,
    topInset: APP_BAR_HEIGHT,
  });
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [draft, setDraft] = useState<Ready | null>(null);

  const { create: createTask } = useTasks();
  const { create: createNote } = useNotes();
  const { create: createExpense, remove: removeExpense } = useExpenses(
    format(new Date(), 'yyyy-MM'),
  );

  const openPanel = () => {
    speech.setText('');
    setProblem(null);
    setOpen(true);
    if (speech.supported) speech.start();
  };
  const closePanel = () => {
    speech.stop();
    setOpen(false);
  };

  const understand = async () => {
    const text = speech.text.trim();
    if (!text || busy) return;
    speech.stop();
    setBusy(true);
    setProblem(null);
    try {
      const result = await voiceApi.parse(text);
      if (result.kind === 'unknown') {
        setProblem(result.reason);
        return;
      }
      setOpen(false);
      setDraft(result);
    } catch (err) {
      setProblem(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const closeDraft = () => setDraft(null);
  const saveNote = (input: Partial<NoteInput>) =>
    createNote({ title: '', content: '', pinned: false, ...input });

  let hint: string = VOICE_TEXT.unsupported;
  if (speech.supported)
    hint = speech.listening ? VOICE_TEXT.hintListening : VOICE_TEXT.hintIdle;
  const micProblem = speech.error ? micMessage(speech.error) : null;

  return (
    <>
      <VoiceFab
        color="primary"
        aria-label={VOICE_TEXT.fabAria}
        title={VOICE_TEXT.fabHint}
        onClick={drag.guardClick(openPanel)}
        dragging={drag.dragging}
        style={drag.style}
        {...drag.handlers}
      >
        <MicRounded />
      </VoiceFab>

      <Panel open={open} onClose={closePanel} aria-labelledby="voice-title">
        <Head>
          <strong id="voice-title">{VOICE_TEXT.title}</strong>
          <IconButton size="small" onClick={closePanel} aria-label="Close">
            <CloseRounded />
          </IconButton>
        </Head>

        {speech.supported && (
          <MicWrap>
            {speech.listening && (
              <>
                <Ring delayS={0} />
                <Ring delayS={0.9} />
              </>
            )}
            <MicButton
              live={speech.listening}
              onClick={speech.listening ? speech.stop : speech.start}
              aria-label={
                speech.listening ? VOICE_TEXT.stopAria : VOICE_TEXT.startAria
              }
            >
              {speech.listening ? <StopRounded /> : <MicRounded />}
            </MicButton>
          </MicWrap>
        )}
        <Hint>
          {speech.listening && (
            <Bars aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </Bars>
          )}
          {hint}
        </Hint>

        <TextField
          multiline
          minRows={3}
          value={speech.text}
          onChange={(e) => speech.setText(e.target.value)}
          placeholder={VOICE_TEXT.placeholder}
          slotProps={{ htmlInput: { maxLength: VOICE_TEXT_MAX } }}
          helperText={speech.interim && <Interim>{speech.interim}</Interim>}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) understand();
          }}
        />
        {!speech.text && (
          <Examples>
            {VOICE_TEXT.examples.map((ex) => (
              <Example
                key={ex}
                type="button"
                onClick={() => speech.setText(ex)}
              >
                {ex}
              </Example>
            ))}
          </Examples>
        )}
        {(problem ?? micProblem) && (
          <ErrorText>{problem ?? micProblem}</ErrorText>
        )}

        <Actions>
          <Button
            variant="contained"
            disabled={!speech.text.trim() || busy}
            onClick={understand}
            startIcon={
              busy ? <CircularProgress size={16} /> : <AutoAwesomeRounded />
            }
            sx={{ borderRadius: 999, px: 2.5 }}
          >
            {busy ? VOICE_TEXT.thinking : VOICE_TEXT.create}
          </Button>
        </Actions>
      </Panel>

      <NoteEditorDialog
        open={draft?.kind === 'note'}
        initial={draft?.kind === 'note' ? draft.note : undefined}
        onClose={closeDraft}
        onSave={saveNote}
      />
      <TaskDialog
        open={draft?.kind === 'task'}
        initial={draft?.kind === 'task' ? (draft.task as TaskInput) : undefined}
        onClose={closeDraft}
        onSave={createTask}
      />
      <ExpenseDialog
        open={draft?.kind === 'expense'}
        initial={
          draft?.kind === 'expense'
            ? (draft.expense as ExpenseInput)
            : undefined
        }
        onClose={closeDraft}
        onSave={createExpense}
        onDelete={removeExpense}
      />
    </>
  );
}

export default VoiceAssistant;
