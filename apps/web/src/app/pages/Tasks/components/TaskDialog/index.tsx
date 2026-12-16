import { useEffect, useState } from 'react';
import { Zoom } from '@mui/material';
import { MobileDatePicker } from '@mui/x-date-pickers';
import CloseRounded from '@mui/icons-material/CloseRounded';
import { format, parseISO } from 'date-fns';
import { Pill, type PastelColor } from '@life-ledger/ui';
import {
  TASK_LISTS,
  TASK_PRIORITIES,
  TASK_TITLE_MAX,
  type TaskInput,
  type TaskPriority,
} from '@life-ledger/shared-types';
import { TASKS_TEXT } from '../../../../constants';
import { DueField } from './DueField';
// Same building blocks as the expense dialog, so both forms feel alike.
import {
  CancelButton,
  CloseButton,
  ErrorText,
  ExpenseDialogRoot as DialogRoot,
  Footer,
  Header,
  HeaderTitle,
  Label,
  SaveButton,
  Sheet,
  TitleInput,
  Toolbar,
} from '../../../Expenses/components/ExpenseDialog/styles';

/** Dialog background follows the chosen priority. */
const PRIORITY_TINT: Record<TaskPriority, PastelColor> = {
  high: 'roseSoft',
  medium: 'peachSoft',
  low: 'skySoft',
};

const emptyDraft = (): TaskInput => ({
  title: '',
  priority: 'medium',
  list: 'Home',
  dueOn: null,
});

export interface TaskDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (input: TaskInput) => Promise<unknown>;
  /** Prefill for a new task, e.g. from a voice command. */
  initial?: TaskInput;
}

export function TaskDialog({
  open,
  onClose,
  onSave,
  initial,
}: Readonly<TaskDialogProps>) {
  const [draft, setDraft] = useState<TaskInput>(emptyDraft);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDraft(initial ? { ...emptyDraft(), ...initial } : emptyDraft());
    setFailed(false);
  }, [open, initial]);

  const set = <K extends keyof TaskInput>(key: K, value: TaskInput[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const canSave = draft.title.trim() !== '' && !busy;

  const save = async () => {
    if (!canSave) return;
    setBusy(true);
    setFailed(false);
    try {
      await onSave({ ...draft, title: draft.title.trim() });
      onClose();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <DialogRoot
      open={open}
      onClose={onClose}
      tint={PRIORITY_TINT[draft.priority]}
      slots={{ transition: Zoom }}
      aria-labelledby="task-dialog-title"
    >
      <Header>
        <HeaderTitle id="task-dialog-title">{TASKS_TEXT.addTitle}</HeaderTitle>
        <CloseButton
          size="small"
          aria-label={TASKS_TEXT.cancel}
          onClick={onClose}
        >
          <CloseRounded fontSize="small" />
        </CloseButton>
      </Header>

      <Sheet>
        <TitleInput
          autoFocus
          placeholder={TASKS_TEXT.fieldTitle}
          value={draft.title}
          onChange={(e) => set('title', e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && save()}
          inputProps={{
            maxLength: TASK_TITLE_MAX,
            'aria-label': TASKS_TEXT.fieldTitle,
          }}
        />
      </Sheet>

      <Label id="task-priority-label">{TASKS_TEXT.fieldPriority}</Label>
      <Toolbar role="radiogroup" aria-labelledby="task-priority-label">
        {TASK_PRIORITIES.map((p) => (
          <Pill
            key={p}
            type="button"
            role="radio"
            aria-checked={draft.priority === p}
            active={draft.priority === p}
            onClick={() => set('priority', p)}
          >
            {TASKS_TEXT.priority[p]}
          </Pill>
        ))}
      </Toolbar>

      <Label id="task-list-label">{TASKS_TEXT.fieldList}</Label>
      <Toolbar role="radiogroup" aria-labelledby="task-list-label">
        {TASK_LISTS.map((l) => (
          <Pill
            key={l}
            type="button"
            role="radio"
            aria-checked={draft.list === l}
            active={draft.list === l}
            onClick={() => set('list', l)}
          >
            {l}
          </Pill>
        ))}
      </Toolbar>

      <Label id="task-due-label">{TASKS_TEXT.fieldDue}</Label>
      <Toolbar role="group" aria-labelledby="task-due-label">
        <MobileDatePicker
          value={draft.dueOn ? parseISO(draft.dueOn) : null}
          onChange={(d) =>
            set(
              'dueOn',
              d && !Number.isNaN(d.getTime()) ? format(d, 'yyyy-MM-dd') : null,
            )
          }
          disablePast
          slots={{ field: DueField }}
        />
      </Toolbar>

      <Footer>
        {failed && <ErrorText role="alert">{TASKS_TEXT.saveFailed}</ErrorText>}
        <CancelButton onClick={onClose}>{TASKS_TEXT.cancel}</CancelButton>
        <SaveButton variant="contained" disabled={!canSave} onClick={save}>
          {TASKS_TEXT.add}
        </SaveButton>
      </Footer>
    </DialogRoot>
  );
}

export default TaskDialog;
