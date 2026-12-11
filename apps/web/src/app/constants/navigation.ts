import type { SvgIconComponent } from '@mui/icons-material';
import HomeRounded from '@mui/icons-material/HomeRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import AccountBalanceWalletRounded from '@mui/icons-material/AccountBalanceWalletRounded';
import FolderRounded from '@mui/icons-material/FolderRounded';
import DirectionsCarRounded from '@mui/icons-material/DirectionsCarRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import StickyNote2Rounded from '@mui/icons-material/StickyNote2Rounded';
import SettingsRounded from '@mui/icons-material/SettingsRounded';
import type { PastelColor } from '@life-ledger/ui';

export interface NavItem {
  label: string;
  path: string;
  Icon: SvgIconComponent;
  /** Pastel token used for the icon tile background. */
  tint: PastelColor;
}

export const ROUTES = {
  home: '/',
  bills: '/bills',
  expenses: '/expenses',
  documents: '/documents',
  vehicles: '/vehicles',
  health: '/health',
  tasks: '/tasks',
  notes: '/notes',
  settings: '/settings',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: ROUTES.home, Icon: HomeRounded, tint: 'lavenderSoft' },
  {
    label: 'Bills',
    path: ROUTES.bills,
    Icon: ReceiptLongRounded,
    tint: 'peachSoft',
  },
  {
    label: 'Expenses',
    path: ROUTES.expenses,
    Icon: AccountBalanceWalletRounded,
    tint: 'mintSoft',
  },
  {
    label: 'Documents',
    path: ROUTES.documents,
    Icon: FolderRounded,
    tint: 'skySoft',
  },
  {
    label: 'Vehicles',
    path: ROUTES.vehicles,
    Icon: DirectionsCarRounded,
    tint: 'roseSoft',
  },
  {
    label: 'Health',
    path: ROUTES.health,
    Icon: FavoriteRounded,
    tint: 'roseSoft',
  },
  {
    label: 'Tasks',
    path: ROUTES.tasks,
    Icon: CheckCircleRounded,
    tint: 'mintSoft',
  },
  {
    label: 'Notes',
    path: ROUTES.notes,
    Icon: StickyNote2Rounded,
    tint: 'peachSoft',
  },
];

/** Pinned to the bottom of the sidebar, apart from the main sections. */
export const SETTINGS_NAV_ITEM: NavItem = {
  label: 'Settings',
  path: ROUTES.settings,
  Icon: SettingsRounded,
  tint: 'lavenderSoft',
};
