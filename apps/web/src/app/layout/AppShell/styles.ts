import {
  List,
  AppBar,
  Drawer,
  IconButton,
  ListItemButton,
  ListItemIcon,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { alpha, styled } from '@mui/material/styles';
import { radius, type PastelColor } from '@life-ledger/ui';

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
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100%',
  padding: theme.spacing(2),
}));

/** Pushes Settings to the bottom of the sidebar. */
export const NavFooter = styled(List)(({ theme }) => ({
  marginTop: 'auto',
  paddingTop: theme.spacing(1),
  borderTop: `1px solid ${theme.palette.divider}`,
}));

export const Brand = styled(Link)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1.25),
  padding: theme.spacing(1, 1.5),
  borderRadius: radius(theme, 0.75),
  color: theme.palette.text.primary,
  textDecoration: 'none',
  fontSize: 20,
  fontWeight: 800,
  transition: 'background-color .2s',
  '& span': { color: theme.palette.primary.main },
  '& svg': { flexShrink: 0, transition: 'transform .3s' },
  '&:hover': { backgroundColor: theme.palette.primary.light },
  '&:hover svg': { transform: 'rotate(-8deg) scale(1.06)' },
  '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}` },
}));

/** Just the logo, left of the menu button, only where the side nav is hidden. */
export const TopBarLogo = styled(Link)(({ theme }) => ({
  display: 'flex',
  marginRight: theme.spacing(0.5),
  padding: theme.spacing(0.5),
  borderRadius: 12,
  transition: 'transform .3s',
  '&:hover': { transform: 'rotate(-8deg) scale(1.06)' },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
  [theme.breakpoints.up('md')]: { display: 'none' },
}));

export const NavButton = styled(ListItemButton)(({ theme }) => ({
  borderRadius: radius(theme, 0.75),
  marginBottom: theme.spacing(0.5),
  transition: 'all .2s',
  '&:hover': {
    backgroundColor: theme.palette.primary.light,
    transform: 'translateX(4px)',
  },
  '&.active': {
    backgroundColor: theme.palette.primary.light,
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
  // On mobile the bar carries the brand, so give it a quiet edge.
  [theme.breakpoints.down('md')]: {
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
}));

export const MenuButton = styled(IconButton)(({ theme }) => ({
  marginRight: theme.spacing(1),
  [theme.breakpoints.up('md')]: { display: 'none' },
}));

export const Spacer = styled('div')({ flexGrow: 1 });

export const Content = styled('main')(({ theme }) => ({
  padding: theme.spacing(2),
  [theme.breakpoints.up('md')]: { padding: theme.spacing(4) },
}));

export const NavIcon = styled(ListItemIcon)({ minWidth: 40 });

/** Small heading above the modules that are not built yet. */
export const NavSectionLabel = styled('div')(({ theme }) => ({
  margin: theme.spacing(2, 2, 0.5),
  fontSize: 11,
  fontWeight: 800,
  letterSpacing: '.08em',
  textTransform: 'uppercase',
  color: theme.palette.text.secondary,
}));

export const SoonBadge = styled('span')(({ theme }) => ({
  fontSize: 10,
  fontWeight: 800,
  padding: theme.spacing(0.25, 0.75),
  borderRadius: 999,
  color: theme.palette.pastel.ink,
  backgroundColor: theme.palette.pastel.butterSoft,
  border: `1px solid ${theme.palette.pastel.butter}`,
}));
