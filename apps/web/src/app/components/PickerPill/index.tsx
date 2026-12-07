import type { MouseEvent, ReactNode } from 'react';
import { usePickerContext } from '@mui/x-date-pickers/hooks';
import CloseRounded from '@mui/icons-material/CloseRounded';
import { Pill, PillClear } from '@life-ledger/ui';

export interface PickerPillProps {
  /** Text when nothing is picked. */
  placeholder: string;
  /** How to show the picked date. */
  formatValue: (value: Date) => string;
  icon: ReactNode;
  activeIcon?: ReactNode;
  /** Show an x to clear the value. */
  clearable?: boolean;
  clearLabel?: string;
}

/**
 * A pill that stands in for a MUI picker's text field: shows the value (or a
 * placeholder) and opens the picker on click. Use as `slots={{ field: ... }}`.
 */
export function PickerPill({
  placeholder,
  formatValue,
  icon,
  activeIcon = icon,
  clearable = false,
  clearLabel = 'Clear',
}: Readonly<PickerPillProps>) {
  const picker = usePickerContext<Date | null>();
  const value = picker.value;
  const text = value ? formatValue(value) : placeholder;

  const clear = (e: MouseEvent) => {
    e.stopPropagation();
    picker.setValue(null);
  };

  return (
    <Pill
      type="button"
      active={!!value}
      ref={picker.triggerRef}
      onClick={() => picker.setOpen((o) => !o)}
      aria-label={value ? `${placeholder}: ${text}` : placeholder}
    >
      {value ? activeIcon : icon}
      {text}
      {clearable && value && (
        <PillClear role="button" aria-label={clearLabel} onClick={clear}>
          <CloseRounded />
        </PillClear>
      )}
    </Pill>
  );
}

export default PickerPill;
