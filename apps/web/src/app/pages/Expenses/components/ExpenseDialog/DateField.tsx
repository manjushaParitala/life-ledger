import { format, isToday, isYesterday } from 'date-fns';
import CalendarMonthRounded from '@mui/icons-material/CalendarMonthRounded';
import { PickerPill } from '../../../../components/PickerPill';
import { EXPENSES_TEXT } from '../../../../constants';

const label = (d: Date) =>
  isToday(d)
    ? EXPENSES_TEXT.today
    : isYesterday(d)
      ? EXPENSES_TEXT.yesterday
      : format(d, 'dd MMM yyyy');

/** Date pill for the expense dialog's date picker. */
export function DateField() {
  return (
    <PickerPill
      placeholder={EXPENSES_TEXT.fieldDate}
      formatValue={label}
      icon={<CalendarMonthRounded />}
    />
  );
}

export default DateField;
