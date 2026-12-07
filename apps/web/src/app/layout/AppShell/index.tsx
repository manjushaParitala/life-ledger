import { useState, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Badge, List, ListItemText, Toolbar } from '@mui/material';
import MenuRounded from '@mui/icons-material/MenuRounded';
import NotificationsRounded from '@mui/icons-material/NotificationsRounded';
import {
  A11Y_TEXT,
  APP_NAME_PREFIX,
  APP_NAME_SUFFIX,
  NAV_ITEMS,
  ROUTES,
} from '../../constants';
import {
  BellButton,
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
  Root,
  Spacer,
  TopBar,
} from './styles';

export interface AppShellProps {
  children: ReactNode;
  /** Unread notification count shown on the bell. */
  notificationCount?: number;
}

export function AppShell({
  children,
  notificationCount = 0,
}: Readonly<AppShellProps>) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  const nav = (
    <NavContainer>
      <Brand>
        {APP_NAME_PREFIX}
        <span>{APP_NAME_SUFFIX}</span>
      </Brand>
      <List>
        {NAV_ITEMS.map(({ label, path, Icon, tint }) => (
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
          </NavButton>
        ))}
      </List>
    </NavContainer>
  );

  return (
    <Root>
      <MobileDrawer variant="temporary" open={mobileOpen} onClose={closeMobile}>
        {nav}
      </MobileDrawer>
      <DesktopDrawer variant="permanent">{nav}</DesktopDrawer>

      <Main>
        <TopBar position="sticky">
          <Toolbar>
            <MenuButton
              onClick={() => setMobileOpen(true)}
              aria-label={A11Y_TEXT.openMenu}
            >
              <MenuRounded />
            </MenuButton>
            <Spacer />
            <BellButton aria-label={A11Y_TEXT.notifications}>
              <Badge badgeContent={notificationCount} color="error">
                <NotificationsRounded />
              </Badge>
            </BellButton>
          </Toolbar>
        </TopBar>
        <Content>{children}</Content>
      </Main>
    </Root>
  );
}

export default AppShell;
