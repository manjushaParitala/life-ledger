import { Children, type KeyboardEvent, type ReactNode } from 'react';
import type { PastelColor } from '../../styles/Theme/colors';
import {
  IconBubble,
  Label,
  StatGridFrame,
  StatGridRoot,
  Tile,
  Value,
} from './styles';

/** Lays out StatTiles in even rows (see StatGridRoot). */
export function StatGrid({ children }: Readonly<{ children: ReactNode }>) {
  const count = Children.toArray(children).length;
  return (
    <StatGridFrame>
      <StatGridRoot count={Math.max(count, 1)}>{children}</StatGridRoot>
    </StatGridFrame>
  );
}

export interface StatTileProps {
  label: string;
  value: string;
  icon?: ReactNode;
  /** Soft pastel token for the background, e.g. 'mintSoft'. */
  tint?: PastelColor;
  /** Position in a row, to stagger the pop-in. */
  index?: number;
  /** Makes the tile a button (e.g. tap to edit). */
  onClick?: () => void;
  ariaLabel?: string;
  /** Shown as selected (e.g. the tile is an active filter). */
  active?: boolean;
}

/** Big number + label, for page summaries. */
export function StatTile({
  label,
  value,
  icon,
  tint = 'lavenderSoft',
  index = 0,
  onClick,
  ariaLabel,
  active = false,
}: Readonly<StatTileProps>) {
  const button = onClick
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': ariaLabel,
        'aria-pressed': active,
        onClick,
        onKeyDown: (e: KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        },
      }
    : {};
  return (
    <Tile
      tint={tint}
      delayMs={index * 80}
      clickable={!!onClick}
      active={active}
      {...button}
    >
      {icon && (
        <IconBubble className="stat-icon" delayMs={index * 80}>
          {icon}
        </IconBubble>
      )}
      <div>
        <Value>{value}</Value>
        <Label>{label}</Label>
      </div>
    </Tile>
  );
}

export default StatTile;
