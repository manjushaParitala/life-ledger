import { useState, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { List, ListItemText, Toolbar } from '@mui/material';
import MenuRounded from '@mui/icons-material/MenuRounded';
import { NotificationBell } from '../NotificationBell';
import { VoiceAssistant } from '../VoiceAssistant';
import { Logo } from './Logo';
import {
  A11Y_TEXT,
  APP_NAME_PREFIX,
  APP_NAME_SUFFIX,
  NAV_ITEMS,
  NAV_TEXT,
  ROUTES,
  SETTINGS_NAV_ITEM,
  type NavItem,
} from '../../constants';
import {
  Brand,
  Content,
  DesktopDrawer,
  IconTile,
  Main,
  MenuButton,
  MobileDrawer,
  NavButton,
  NavIcon,
  NavContainer,
  NavFooter,
  NavSectionLabel,
  Root,
  SoonBadge,
  Spacer,
  TopBar,
  TopBarLogo,
} from './styles';

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: Readonly<AppShellProps>) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);
  const queryClient = useQueryClient();

  // The logo always lands you on a fresh home page: refetch everything.
  const goHome = () => {
    closeMobile();
    queryClient.invalidateQueries();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const brand = (
    <>
      <Logo />
      <div>
        {APP_NAME_PREFIX}
        <span>{APP_NAME_SUFFIX}</span>
      </div>
    </>
  );

  const navLink = ({ label, path, Icon, tint, soon }: NavItem) => (
    <NavButton
      key={path}
      component={NavLink}
      to={path}
      end={path === ROUTES.home}
      onClick={closeMobile}
    >
      <NavIcon>
        <IconTile tint={tint}>
          <Icon fontSize="small" />
        </IconTile>
      </NavIcon>
      <ListItemText primary={label} />
      {soon && <SoonBadge>{NAV_TEXT.soon}</SoonBadge>}
    </NavButton>
  );

  const nav = (
    <NavContainer>
      <Brand to={ROUTES.home} onClick={goHome} aria-label={A11Y_TEXT.home}>
        {brand}
      </Brand>
      <List>{NAV_ITEMS.filter((i) => !i.soon).map(navLink)}</List>
      <NavSectionLabel>{NAV_TEXT.inTheWorks}</NavSectionLabel>
      <List>{NAV_ITEMS.filter((i) => i.soon).map(navLink)}</List>
      <NavFooter>{navLink(SETTINGS_NAV_ITEM)}</NavFooter>
    </NavContainer>
  );

  return (
    <Root>
      <MobileDrawer variant="temporary" open={mobileOpen} onClose={closeMobile}>
        {nav}
      </MobileDrawer>
      <DesktopDrawer variant="permanent">{nav}</DesktopDrawer>

      <Main data-zoom>
        <TopBar position="sticky">
          <Toolbar>
            <TopBarLogo
              to={ROUTES.home}
              onClick={goHome}
              aria-label={A11Y_TEXT.home}
            >
              <Logo size={34} />
            </TopBarLogo>
            <MenuButton
              onClick={() => setMobileOpen(true)}
              aria-label={A11Y_TEXT.openMenu}
            >
              <MenuRounded />
            </MenuButton>
            <Spacer />
            <NotificationBell />
          </Toolbar>
        </TopBar>
        <Content>{children}</Content>
      </Main>
      <VoiceAssistant />
    </Root>
  );
}

export default AppShell;
