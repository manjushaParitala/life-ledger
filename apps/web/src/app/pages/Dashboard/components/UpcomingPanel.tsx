import { useState, type ReactNode } from 'react';
import { format } from 'date-fns';
import { alpha, styled, useTheme } from '@mui/material/styles';
import EventNoteRounded from '@mui/icons-material/EventNoteRounded';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import ExpandLessRounded from '@mui/icons-material/ExpandLessRounded';
import { EmptyState, type PastelColor } from '@life-ledger/ui';
import {
  formatCurrency,
  getDueInfo,
  getDueLabel,
  type DueStatus,
} from '@life-ledger/shared-utils';
import { DASHBOARD_PAGE_TEXT } from '../../../constants';
import { MoreButton, PANEL_ROWS as MAX_ROWS, staggered } from '../styles';
import { Panel } from './Panel';

/** One timeline entry; tasks may have no date. */
export interface UpcomingItem {
  id: string;
  title: string;
  category: string;
  due: Date | null;
  amount?: number;
}

const STATUS_TONE: Record<DueStatus | 'none', PastelColor> = {
  overdue: 'rose',
  today: 'peach',
  soon: 'butter',
  upcoming: 'sky',
  none: 'mint',
};
/** Rows shown before "+N more". */

const Timeline = styled('ol')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  position: 'relative',
  display: 'grid',
  gap: theme.spacing(1.5),
  // The rail behind the dots.
  '&::before': {
    content: '""',
    position: 'absolute',
    left: 25,
    top: 8,
    bottom: 8,
    width: 2,
    borderRadius: 2,
    backgroundColor: theme.palette.divider,
  },
}));
const Item = styled('li')(({ theme }) => ({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: '52px minmax(0, 1fr) auto',
  alignItems: 'center',
  gap: theme.spacing(1.5),
}));
const DateBlock = styled('div', {
  shouldForwardProp: (p) => p !== 'tone',
})<{ tone: string }>(({ theme, tone }) => ({
  position: 'relative',
  zIndex: 1,
  width: 52,
  height: 52,
  borderRadius: 14,
  display: 'grid',
  placeContent: 'center',
  textAlign: 'center',
  lineHeight: 1.1,
  backgroundColor: theme.palette.background.paper,
  border: `2px solid ${tone}`,
  boxShadow: `0 0 0 4px ${theme.palette.background.paper}`,
  '& b': { fontSize: 18, fontWeight: 800 },
  '& small': {
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    color: theme.palette.text.secondary,
  },
}));
const Text = styled('div')({ minWidth: 0 });
const Title = styled('div')({
  fontSize: 14,
  fontWeight: 700,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
const Sub = styled('div')(({ theme }) => ({
  fontSize: 12,
  color: theme.palette.text.secondary,
}));
const Chip = styled('span', {
  shouldForwardProp: (p) => p !== 'tone',
})<{ tone: string }>(({ theme, tone }) => ({
  fontSize: 12,
  fontWeight: 700,
  padding: theme.spacing(0.25, 1),
  borderRadius: 999,
  whiteSpace: 'nowrap',
  backgroundColor: alpha(tone, 0.28),
}));

export interface UpcomingPanelProps {
  title: string;
  items: UpcomingItem[];
  /** Filter chip etc. beside the title. */
  aside?: ReactNode;
  index: number;
}

/** Everything coming up as a compact dated timeline. */
export function UpcomingPanel({
  title,
  items,
  aside,
  index,
}: Readonly<UpcomingPanelProps>) {
  const theme = useTheme();
  const T = DASHBOARD_PAGE_TEXT;
  const [expanded, setExpanded] = useState(false);
  const rows = expanded ? items : items.slice(0, MAX_ROWS);
  const hidden = items.length - MAX_ROWS;

  return (
    <Panel
      title={title}
      icon={<EventNoteRounded />}
      tint="skySoft"
      aside={aside}
      index={index}
    >
      {rows.length === 0 ? (
        <EmptyState title={T.filterEmptyTitle} message={T.filterEmptyMessage} />
      ) : (
        <Timeline>
          {rows.map((item, i) => {
            const info = item.due ? getDueInfo(item.due) : null;
            const tone =
              theme.palette.pastel[STATUS_TONE[info?.status ?? 'none']];
            const sub = item.amount
              ? `${item.category} · ${formatCurrency(item.amount)}`
              : item.category;
            return (
              <Item
                key={item.id}
                // Rows revealed by "+N more" stagger from the first new one.
                sx={staggered(i < MAX_ROWS ? i : i - MAX_ROWS)}
              >
                <DateBlock tone={tone}>
                  {item.due ? (
                    <>
                      <b>{format(item.due, 'd')}</b>
                      <small>{format(item.due, 'MMM')}</small>
                    </>
                  ) : (
                    <small>{T.noDate}</small>
                  )}
                </DateBlock>
                <Text>
                  <Title>{item.title}</Title>
                  <Sub>{sub}</Sub>
                </Text>
                <Chip tone={tone}>
                  {info ? getDueLabel(info) : T.noDueLabel}
                </Chip>
              </Item>
            );
          })}
        </Timeline>
      )}
      {hidden > 0 && (
        <MoreButton
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          endIcon={expanded ? <ExpandLessRounded /> : <ExpandMoreRounded />}
        >
          {expanded ? T.showLess : T.more(hidden)}
        </MoreButton>
      )}
    </Panel>
  );
}
