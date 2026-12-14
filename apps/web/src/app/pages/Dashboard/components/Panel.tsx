import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import type { PastelColor } from '@life-ledger/ui';
import { DASHBOARD_PAGE_TEXT } from '../../../constants';
import {
  PanelHead,
  PanelIcon,
  PanelRoot,
  PanelTitle,
  ViewAll,
} from '../styles';

export interface PanelProps {
  title: string;
  icon: ReactNode;
  tint: PastelColor;
  /** Page the "View all" link opens. */
  to?: string;
  /** Extra bits beside the title, e.g. a count or a filter chip. */
  aside?: ReactNode;
  /** Entrance stagger. */
  index?: number;
  children: ReactNode;
}

/** A white dashboard card with an icon title row and a "View all" link. */
export function Panel({
  title,
  icon,
  tint,
  to,
  aside,
  index = 0,
  children,
}: Readonly<PanelProps>) {
  const navigate = useNavigate();
  return (
    <PanelRoot delayMs={index * 90} aria-label={title}>
      <PanelHead>
        <PanelIcon tint={tint}>{icon}</PanelIcon>
        <PanelTitle variant="h2">{title}</PanelTitle>
        {aside}
        {to && (
          <ViewAll
            endIcon={<ChevronRightRounded />}
            onClick={() => navigate(to)}
          >
            {DASHBOARD_PAGE_TEXT.viewAll}
          </ViewAll>
        )}
      </PanelHead>
      {children}
    </PanelRoot>
  );
}
