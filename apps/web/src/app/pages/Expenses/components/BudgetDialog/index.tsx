import { useEffect, useState } from 'react';
import { Zoom } from '@mui/material';
import CloseRounded from '@mui/icons-material/CloseRounded';
import AccountBalanceRounded from '@mui/icons-material/AccountBalanceRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { Pill } from '@life-ledger/ui';
import { formatCurrency } from '@life-ledger/shared-utils';
import {
  BUDGET_AMOUNT_MAX,
  type BudgetInput,
  type BudgetSource,
} from '@life-ledger/shared-types';
import { EXPENSES_TEXT } from '../../../../constants';
import {
  AmountInput,
  AmountRow,
  CancelButton,
  CloseButton,
  ErrorText,
  ExpenseDialogRoot,
  Footer,
  Header,
  HeaderIcon,
  HeaderTitle,
  Rupee,
  SaveButton,
} from '../ExpenseDialog/styles';
import { Hint, Options } from './styles';

/** Whole rupees or up to 2 decimals. */
const AMOUNT_PATTERN = /^\d{0,9}(\.\d{0,2})?$/;

export interface BudgetDialogProps {
  open: boolean;
  /** e.g. 'November 2026' */
  monthName: string;
  current: number | null;
  /** Where `current` came from; a month's own budget starts with "every month" unticked. */
  source: BudgetSource | null;
  defaultAmount: number | null;
  onClose: () => void;
  onSave: (input: BudgetInput) => Promise<unknown>;
}

export function BudgetDialog({
  open,
  monthName,
  current,
  source,
  defaultAmount,
  onClose,
  onSave,
}: Readonly<BudgetDialogProps>) {
  const [value, setValue] = useState('');
  const [makeDefault, setMakeDefault] = useState(true);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    setFailed(false);
    setValue(current === null ? '' : String(current));
    setMakeDefault(source !== 'month');
  }, [open, current, source]);

  const amount = Number(value);
  const canSave = amount > 0 && amount <= BUDGET_AMOUNT_MAX && !busy;

  const save = async () => {
    if (!canSave) return;
    setBusy(true);
    setFailed(false);
    try {
      await onSave({ amount, makeDefault });
      onClose();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <ExpenseDialogRoot
      open={open}
      onClose={onClose}
      tint="butterSoft"
      slots={{ transition: Zoom }}
      aria-labelledby="budget-dialog-title"
    >
      <Header>
        <HeaderIcon>
          <AccountBalanceRounded fontSize="small" />
        </HeaderIcon>
        <HeaderTitle id="budget-dialog-title">
          {EXPENSES_TEXT.budgetTitle(monthName)}
        </HeaderTitle>
        <CloseButton
          size="small"
          aria-label={EXPENSES_TEXT.cancel}
          onClick={onClose}
        >
          <CloseRounded fontSize="small" />
        </CloseButton>
      </Header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <AmountRow>
          <Rupee aria-hidden>₹</Rupee>
          <AmountInput
            autoFocus
            placeholder="0"
            value={value}
            onChange={(e) =>
              AMOUNT_PATTERN.test(e.target.value) && setValue(e.target.value)
            }
            inputProps={{
              inputMode: 'decimal',
              'aria-label': EXPENSES_TEXT.fieldBudget,
            }}
          />
        </AmountRow>
        <Options>
          <Pill
            type="button"
            active={makeDefault}
            aria-pressed={makeDefault}
            onClick={() => setMakeDefault((d) => !d)}
          >
            {makeDefault && <CheckRounded fontSize="small" />}
            {EXPENSES_TEXT.useAsDefault}
          </Pill>
        </Options>
        <Hint>
          {makeDefault
            ? EXPENSES_TEXT.defaultHint
            : EXPENSES_TEXT.monthOnlyHint(
                monthName,
                defaultAmount === null ? null : formatCurrency(defaultAmount),
              )}
        </Hint>

        <Footer>
          {failed && (
            <ErrorText role="alert">{EXPENSES_TEXT.saveFailed}</ErrorText>
          )}
          <CancelButton onClick={onClose}>{EXPENSES_TEXT.cancel}</CancelButton>
          <SaveButton type="submit" variant="contained" disabled={!canSave}>
            {EXPENSES_TEXT.save}
          </SaveButton>
        </Footer>
      </form>
    </ExpenseDialogRoot>
  );
}

export default BudgetDialog;
