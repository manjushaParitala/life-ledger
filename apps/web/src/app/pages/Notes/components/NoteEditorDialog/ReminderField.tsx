import { format } from 'date-fns';
import NotificationsNoneRounded from '@mui/icons-material/NotificationsNoneRounded';
import NotificationsActiveRounded from '@mui/icons-material/NotificationsActiveRounded';
import { NOTES_TEXT } from '../../../../constants';
import { PickerPill } from '../../../../components/PickerPill';

/** "Remind me" pill for the note editor's date-time picker. */
export function ReminderField() {
  return (
    <PickerPill
      placeholder={NOTES_TEXT.fieldReminder}
      formatValue={(d) => format(d, 'dd MMM, h:mm a')}
      icon={<NotificationsNoneRounded />}
      activeIcon={<NotificationsActiveRounded />}
      clearable
      clearLabel={NOTES_TEXT.clearReminder}
    />
  );
}

export default ReminderField;
