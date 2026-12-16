import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@mui/material';
import NotificationsRounded from '@mui/icons-material/NotificationsRounded';
import { Mascot, StatusChip } from '@life-ledger/ui';
import {
  formatDate,
  getDueInfo,
  getDueLabel,
  type DueStatus,
} from '@life-ledger/shared-utils';
import { A11Y_TEXT, BELL_TEXT, NAV_ITEMS, ROUTES } from '../../constants';
import { useDueItems } from '../../hooks/useDueItems';
import { useSettings } from '../../settings/SettingsContext';
import { SEEN_ALERTS_MAX } from '@life-ledger/shared-types';
import type { DueItem } from '../../mock-data/dueSoon';
import {
  BellButton,
  Empty,
  EmptyMessage,
  EmptyTitle,
  GroupLabel,
  Item,
  ItemIcon,
  ItemMeta,
  ItemText,
  ItemTitle,
  MarkSeenButton,
  NewDot,
  Panel,
  PanelHeader,
  PanelSubtitle,
  PanelTitle,
  Scroll,
  SeeAll,
} from './styles';

/** Anything overdue or due within this many days rings the bell. */
const BELL_WINDOW_DAYS = 3;
const GROUPS: Exclude<DueStatus, 'upcoming'>[] = ['overdue', 'today', 'soon'];

/** An alert is "seen" per item and due date, so a moved date rings again. */
const alertKey = (i: DueItem) => `${i.id}@${formatDate(i.due)}`;

/** Nav entry for a category, for its icon, tint and page. */
const navFor = (category: string) =>
  NAV_ITEMS.find((n) => n.label === category) ?? NAV_ITEMS[0];

export function NotificationBell() {
  const navigate = useNavigate();
  const { items, isLoading } = useDueItems();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const { settings, update, ready } = useSettings();
  const seen = settings.seenAlerts;

  const urgent = useMemo(() => {
    const now = new Date();
    return items
      .map((item) => ({
        item,
        info: getDueInfo(item.due, now, BELL_WINDOW_DAYS),
      }))
      .filter(({ info }) => info.status !== 'upcoming');
  }, [items]);

  const unseen = urgent.filter(({ item }) => !seen.includes(alertKey(item)));

  // Forget keys for alerts that are gone, so the saved list doesn't grow forever.
  // Wait for tasks and settings, or live keys would be dropped as "gone".
  useEffect(() => {
    if (isLoading || !ready) return;
    const live = new Set(urgent.map(({ item }) => alertKey(item)));
    const kept = seen.filter((k) => live.has(k));
    if (kept.length !== seen.length) update({ seenAlerts: kept });
  }, [seen, urgent, isLoading, ready, update]);

  const markSeen = (keys: string[]) => {
    const next = [...new Set([...seen, ...keys])];
    if (next.length !== seen.length)
      update({ seenAlerts: next.slice(-SEEN_ALERTS_MAX) });
  };

  const close = () => setAnchor(null);
  const go = (path: string, item?: DueItem) => {
    if (item) markSeen([alertKey(item)]);
    close();
    navigate(path);
  };

  return (
    <>
      <BellButton
        ringing={unseen.length > 0}
        aria-label={`${A11Y_TEXT.notifications} (${unseen.length})`}
        aria-haspopup="dialog"
        aria-expanded={!!anchor}
        onClick={(e) => setAnchor(e.currentTarget)}
      >
        <Badge badgeContent={unseen.length} max={9} color="error">
          <NotificationsRounded />
        </Badge>
      </BellButton>

      <Panel
        open={!!anchor}
        anchorEl={anchor}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { role: 'dialog', 'aria-label': BELL_TEXT.title } }}
      >
        <PanelHeader>
          <div>
            <PanelTitle>{BELL_TEXT.title}</PanelTitle>
            <PanelSubtitle>{BELL_TEXT.subtitle}</PanelSubtitle>
          </div>
          <MarkSeenButton
            size="small"
            disabled={unseen.length === 0}
            onClick={() => markSeen(unseen.map(({ item }) => alertKey(item)))}
          >
            {BELL_TEXT.markAllSeen}
          </MarkSeenButton>
        </PanelHeader>

        {urgent.length === 0 ? (
          <Empty>
            <Mascot size={72} />
            <EmptyTitle>{BELL_TEXT.emptyTitle}</EmptyTitle>
            <EmptyMessage>{BELL_TEXT.emptyMessage}</EmptyMessage>
          </Empty>
        ) : (
          <Scroll>
            {GROUPS.map((status) => {
              const group = urgent.filter(({ info }) => info.status === status);
              if (!group.length) return null;
              return (
                <section key={status}>
                  <GroupLabel>{BELL_TEXT.groups[status]}</GroupLabel>
                  {group.map(({ item, info }, index) => {
                    const nav = navFor(item.category);
                    const isNew = !seen.includes(alertKey(item));
                    return (
                      <Item
                        key={item.id}
                        type="button"
                        index={index}
                        onClick={() => go(nav.path, item)}
                      >
                        <ItemIcon tint={nav.tint}>
                          <nav.Icon />
                        </ItemIcon>
                        <ItemText>
                          <ItemTitle>{item.title}</ItemTitle>
                          <ItemMeta>
                            {item.category} · {formatDate(item.due)}
                          </ItemMeta>
                        </ItemText>
                        <StatusChip
                          status={info.status}
                          label={getDueLabel(info)}
                        />
                        {isNew && <NewDot aria-label={BELL_TEXT.unseen} />}
                      </Item>
                    );
                  })}
                </section>
              );
            })}
          </Scroll>
        )}

        <SeeAll onClick={() => go(ROUTES.home)}>{BELL_TEXT.seeAll}</SeeAll>
      </Panel>
    </>
  );
}

export default NotificationBell;
