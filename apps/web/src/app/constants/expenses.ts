import type { SvgIconComponent } from '@mui/icons-material';
import RestaurantRounded from '@mui/icons-material/RestaurantRounded';
import ShoppingBasketRounded from '@mui/icons-material/ShoppingBasketRounded';
import DirectionsCarRounded from '@mui/icons-material/DirectionsCarRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import LocalHospitalRounded from '@mui/icons-material/LocalHospitalRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import CelebrationRounded from '@mui/icons-material/CelebrationRounded';
import CategoryRounded from '@mui/icons-material/CategoryRounded';
import type { ExpenseCategory } from '@life-ledger/shared-types';
import type { PastelColor } from '@life-ledger/ui';

export interface CategoryMeta {
  label: string;
  Icon: SvgIconComponent;
  /** Strong tone for the breakdown bar and legend dot. */
  color: PastelColor;
  /** Soft tone for icon tiles. */
  soft: PastelColor;
}

export const EXPENSE_CATEGORY_META: Record<ExpenseCategory, CategoryMeta> = {
  food: {
    label: 'Food & dining',
    Icon: RestaurantRounded,
    color: 'peach',
    soft: 'peachSoft',
  },
  groceries: {
    label: 'Groceries',
    Icon: ShoppingBasketRounded,
    color: 'mint',
    soft: 'mintSoft',
  },
  travel: {
    label: 'Travel',
    Icon: DirectionsCarRounded,
    color: 'sky',
    soft: 'skySoft',
  },
  shopping: {
    label: 'Shopping',
    Icon: ShoppingBagRounded,
    color: 'lavender',
    soft: 'lavenderSoft',
  },
  health: {
    label: 'Health',
    Icon: LocalHospitalRounded,
    color: 'rose',
    soft: 'roseSoft',
  },
  bills: {
    label: 'Bills',
    Icon: ReceiptLongRounded,
    color: 'inkMuted',
    soft: 'canvas',
  },
  fun: {
    label: 'Fun',
    Icon: CelebrationRounded,
    color: 'butter',
    soft: 'butterSoft',
  },
  other: {
    label: 'Other',
    Icon: CategoryRounded,
    color: 'lavenderLight',
    soft: 'canvas',
  },
};
