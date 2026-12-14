export * from './navigation';

export const APP_NAME_PREFIX = 'Life';
export const APP_NAME_SUFFIX = 'Ledger';

export const DASHBOARD_TEXT = {
  dueSoonTitle: 'Due soon',
  subtitle: (count: number) =>
    `You have ${count} thing${count === 1 ? '' : 's'} coming up. Ledgie is keeping an eye on them.`,
};

export const COMING_SOON_TEXT = {
  message: 'Ledgie is still building this page. Check back soon!',
  notFoundTitle: 'Page not found',
};

export const NAV_TEXT = {
  inTheWorks: 'In the works',
  soon: 'Soon',
};

export const A11Y_TEXT = {
  openMenu: 'Open menu',
  notifications: 'Notifications',
};

export const BELL_TEXT = {
  title: 'Heads up',
  subtitle: 'Overdue or due in the next 3 days.',
  markAllSeen: 'Mark all as seen',
  groups: { overdue: 'Overdue', today: 'Today', soon: 'Coming up' },
  emptyTitle: 'All clear!',
  emptyMessage: 'Nothing urgent. Ledgie will ring if something comes up.',
  seeAll: 'See everything on Home',
  unseen: 'New',
};

export const NOTES_TEXT = {
  title: 'Notes',
  subtitle: 'Little things worth remembering.',
  newNote: 'New note',
  searchPlaceholder: 'Search notes',
  searchSubmit: 'Search',
  filterAll: 'All',
  filterPinned: 'Pinned',
  filterReminders: 'With reminders',
  emptyTitle: 'No notes yet',
  emptyMessage:
    'Jot down anything: agent numbers, gift ideas, where the warranty card is. Ledgie will remember.',
  noMatchTitle: 'Nothing matches',
  noMatchMessage: 'Try a different word or filter.',
  dialogCreate: 'New note',
  dialogEdit: 'Edit note',
  fieldTitle: 'Title',
  fieldContent: 'Write something...',
  fieldReminder: 'Remind me',
  fieldColor: 'Colour',
  pin: 'Pin note',
  pinShort: 'Pin',
  pinned: 'Pinned',
  clearReminder: 'Clear reminder',
  unpin: 'Unpin note',
  delete: 'Delete note',
  confirmDeleteTitle: 'Delete this note?',
  confirmDeleteMessage: (title: string) =>
    title ? `"${title}" will be gone for good.` : 'It will be gone for good.',
  confirmDeleteYes: 'Delete',
  confirmDeleteNo: 'Keep it',
  cancel: 'Cancel',
  save: 'Save',
  untitled: 'Untitled',
  saveFailed: "Couldn't save. Try again?",
  loadFailedTitle: "Ledgie couldn't reach your notes",
  loadFailedMessage: 'Check that the API is running, then try again.',
  retry: 'Try again',
};
export * from './pages';
export * from './expenses';
