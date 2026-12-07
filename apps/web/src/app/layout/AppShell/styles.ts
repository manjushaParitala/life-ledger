import {
  AppBar,
  Drawer,
  IconButton,
  ListItemButton,
  ListItemIcon,
  Typography,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { radius, wiggle, type PastelColor } from '@life-ledger/ui';

export const DRAWER_WIDTH = 248;

export const Root = styled('div')({ display: 'flex', minHeight: '100vh' });

export const MobileDrawer = styled(Drawer)(({ theme }) => ({
  [theme.breakpoints.up('md')]: { display: 'none' },
  '& .MuiDrawer-paper': { width: DRAWER_WIDTH },
}));

export const DesktopDrawer = styled(Drawer)(({ theme }) => ({
  display: 'none',
  width: DRAWER_WIDTH,
  flexShrink: 0,
  [theme.breakpoints.up('md')]: { display: 'block' },
  '& .MuiDrawer-paper': {
    width: DRAWER_WIDTH,
    border: 'none',
    backgroundColor: theme.palette.background.paper,
  },
}));

export const NavContainer = styled('nav')(({ theme }) => ({
  padding: theme.spacing(2),
}));

export const Brand = styled(Typography)(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
  fontSize: 20,
  fontWeight: 800,
  '& span': { color: theme.palette.primary.main },
}));

export const NavButton = styled(ListItemButton)(({ theme }) => ({
  borderRadius: radius(theme, 0.75),
  marginBottom: theme.spacing(0.5),
  transition: 'all .2s',
  '&:hover': {
    backgroundColor: theme.palette.pastel.lavenderSoft,
    transform: 'translateX(4px)',
  },
  '&.active': {
    backgroundColor: theme.palette.pastel.lavenderSoft,
    '& .MuiListItemText-primary': { fontWeight: 800 },
  },
})) as typeof ListItemButton; // cast keeps the polymorphic `component` prop

export const IconTile = styled('span', {
  shouldForwardProp: (prop) => prop !== 'tint',
})<{ tint: PastelColor }>(({ theme, tint }) => ({
  display: 'flex',
  padding: theme.spacing(0.6),
  borderRadius: radius(theme, 0.5),
  backgroundColor: theme.palette.pastel[tint],
  color: theme.palette.pastel.ink,
}));

export const Main = styled('div')({ flexGrow: 1, minWidth: 0 });

export const TopBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: alpha(theme.palette.background.default, 0.8),
  backdropFilter: 'blur(8px)',
  boxShadow: 'none',
  color: theme.palette.text.primary,
}));

export const MenuButton = styled(IconButton)(({ theme }) => ({
  marginRight: theme.spacing(1),
  [theme.breakpoints.up('md')]: { display: 'none' },
}));

export const BellButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  '& svg': {
    transformOrigin: 'top center',
    animation: `${wiggle} 4s ease-in-out infinite`,
  },
}));

export const Spacer = styled('div')({ flexGrow: 1 });

export const Content = styled('main')(({ theme }) => ({
  padding: theme.spacing(2),
  [theme.breakpoints.up('md')]: { padding: theme.spacing(4) },
}));

export const NavIcon = styled(ListItemIcon)({ minWidth: 40 });
