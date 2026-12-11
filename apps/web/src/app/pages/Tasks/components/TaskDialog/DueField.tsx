import { format, isToday, isTomorrow } from 'date-fns';
import EventRounded from '@mui/icons-material/EventRounded';
import { PickerPill } from '../../../../components/PickerPill';
import { TASKS_TEXT } from '../../../../constants';

const label = (d: Date) =>
  isToday(d)
    ? TASKS_TEXT.today
    : isTomorrow(d)
      ? TASKS_TEXT.tomorrow
      : format(d, 'dd MMM yyyy');

/** Due-date pill for the task dialog; clearable, since a due date is optional. */
export function DueField() {
  return (
    <PickerPill
      placeholder={TASKS_TEXT.noDue}
      formatValue={label}
      icon={<EventRounded />}
      clearable
      clearLabel={TASKS_TEXT.clearDue}
    />
  );
}

export default DueField;
