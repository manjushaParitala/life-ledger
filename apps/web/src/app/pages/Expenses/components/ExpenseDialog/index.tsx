import { useEffect, useState } from 'react';
import { Zoom } from '@mui/material';
import { MobileDatePicker } from '@mui/x-date-pickers';
import CloseRounded from '@mui/icons-material/CloseRounded';
import { format, parseISO } from 'date-fns';
import { Pill } from '@life-ledger/ui';
import {
  EXPENSE_AMOUNT_MAX,
  EXPENSE_CATEGORIES,
  EXPENSE_NOTE_MAX,
  EXPENSE_TITLE_MAX,
  PAYMENT_METHODS,
  type Expense,
  type ExpenseCategory,
  type ExpenseInput,
  type PaymentMethod,
} from '@life-ledger/shared-types';
import { EXPENSE_CATEGORY_META, EXPENSES_TEXT } from '../../../../constants';
import { DateField } from './DateField';
import {
  AmountInput,
  AmountRow,
  CancelButton,
  CategoryGrid,
  CategoryTile,
  CloseButton,
  DeleteButton,
  ErrorText,
  ExpenseDialogRoot,
  Footer,
  Header,
  HeaderIcon,
  HeaderTitle,
  Label,
  NoteInput,
  Rupee,
  SaveButton,
  Sheet,
  TitleInput,
  Toolbar,
} from './styles';

interface Draft {
  amount: string;
  title: string;
  category: ExpenseCategory;
  method: PaymentMethod;
  spentOn: string;
  note: string;
}

const todayKey = () => format(new Date(), 'yyyy-MM-dd');
const emptyDraft = (): Draft => ({
  amount: '',
  title: '',
  category: 'food',
  method: 'UPI',
  spentOn: todayKey(),
  note: '',
});

/** Up to 2 decimals, digits only. */
const AMOUNT_PATTERN = /^\d{0,8}(\.\d{0,2})?$/;

export interface ExpenseDialogProps {
  open: boolean;
  /** Expense being edited; undefined = add new. */
  expense?: Expense;
  onClose: () => void;
  onSave: (input: ExpenseInput) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
  /** Prefill for a new expense, e.g. from a voice command. */
  initial?: ExpenseInput;
}

export function ExpenseDialog({
  open,
  expense,
  onClose,
  onSave,
  onDelete,
  initial,
}: Readonly<ExpenseDialogProps>) {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    setFailed(false);
    const from = expense ?? initial;
    setDraft(
      from
        ? {
            amount: from.amount ? String(from.amount) : '',
            title: from.title,
            category: from.category,
            method: from.method,
            spentOn: from.spentOn,
            note: from.note ?? '',
          }
        : emptyDraft(),
    );
  }, [open, expense, initial]);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const amount = Number(draft.amount);
  const canSave =
    amount > 0 &&
    amount <= EXPENSE_AMOUNT_MAX &&
    draft.title.trim() !== '' &&
    !busy;
  const meta = EXPENSE_CATEGORY_META[draft.category];

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setFailed(false);
    try {
      await action();
      onClose();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const save = () =>
    canSave &&
    run(() =>
      onSave({
        amount,
        title: draft.title.trim(),
        category: draft.category,
        method: draft.method,
        spentOn: draft.spentOn,
        note: draft.note.trim(),
      }),
    );

  return (
    <ExpenseDialogRoot
      open={open}
      onClose={onClose}
      tint={meta.soft}
      slots={{ transition: Zoom }}
      aria-labelledby="expense-dialog-title"
      onKeyDown={(e) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) save();
      }}
    >
      <Header>
        <HeaderIcon key={draft.category}>
          <meta.Icon fontSize="small" />
        </HeaderIcon>
        <HeaderTitle id="expense-dialog-title">
          {expense ? EXPENSES_TEXT.editTitle : EXPENSES_TEXT.addTitle}
        </HeaderTitle>
        <CloseButton
          size="small"
          aria-label={EXPENSES_TEXT.cancel}
          onClick={onClose}
        >
          <CloseRounded fontSize="small" />
        </CloseButton>
      </Header>

      <AmountRow>
        <Rupee aria-hidden>₹</Rupee>
        <AmountInput
          autoFocus
          placeholder="0"
          value={draft.amount}
          onChange={(e) =>
            AMOUNT_PATTERN.test(e.target.value) && set('amount', e.target.value)
          }
          inputProps={{
            inputMode: 'decimal',
            'aria-label': EXPENSES_TEXT.fieldAmount,
          }}
        />
      </AmountRow>

      <Sheet>
        <TitleInput
          placeholder={EXPENSES_TEXT.fieldTitle}
          value={draft.title}
          onChange={(e) => set('title', e.target.value)}
          inputProps={{
            maxLength: EXPENSE_TITLE_MAX,
            'aria-label': EXPENSES_TEXT.fieldTitle,
          }}
        />
        <NoteInput
          multiline
          maxRows={3}
          placeholder={EXPENSES_TEXT.fieldNote}
          value={draft.note}
          onChange={(e) => set('note', e.target.value)}
          inputProps={{
            maxLength: EXPENSE_NOTE_MAX,
            'aria-label': EXPENSES_TEXT.fieldNote,
          }}
        />
      </Sheet>

      <Label id="expense-category-label">{EXPENSES_TEXT.fieldCategory}</Label>
      <CategoryGrid role="radiogroup" aria-labelledby="expense-category-label">
        {EXPENSE_CATEGORIES.map((c) => {
          const m = EXPENSE_CATEGORY_META[c];
          return (
            <CategoryTile
              key={c}
              type="button"
              role="radio"
              aria-checked={draft.category === c}
              selected={draft.category === c}
              color={m.soft}
              onClick={() => set('category', c)}
            >
              <m.Icon />
              {m.label.split(' ')[0]}
            </CategoryTile>
          );
        })}
      </CategoryGrid>

      <Label id="expense-paid-label">{EXPENSES_TEXT.fieldPaid}</Label>
      <Toolbar role="group" aria-labelledby="expense-paid-label">
        <MobileDatePicker
          value={parseISO(draft.spentOn)}
          onChange={(d) =>
            d &&
            !Number.isNaN(d.getTime()) &&
            set('spentOn', format(d, 'yyyy-MM-dd'))
          }
          disableFuture
          slots={{ field: DateField }}
        />
        {PAYMENT_METHODS.map((m) => (
          <Pill
            key={m}
            type="button"
            active={draft.method === m}
            aria-pressed={draft.method === m}
            onClick={() => set('method', m)}
          >
            {m}
          </Pill>
        ))}
      </Toolbar>

      <Footer>
        {expense && (
          <DeleteButton
            disabled={busy}
            onClick={() => run(() => onDelete(expense.id))}
          >
            {EXPENSES_TEXT.delete}
          </DeleteButton>
        )}
        {failed && (
          <ErrorText role="alert">{EXPENSES_TEXT.saveFailed}</ErrorText>
        )}
        <CancelButton onClick={onClose}>{EXPENSES_TEXT.cancel}</CancelButton>
        <SaveButton variant="contained" disabled={!canSave} onClick={save}>
          {expense ? EXPENSES_TEXT.save : EXPENSES_TEXT.add}
        </SaveButton>
      </Footer>
    </ExpenseDialogRoot>
  );
}

export default ExpenseDialog;
