import type { KeyboardEvent, ReactNode } from 'react';
import type { PastelColor } from '../../styles/Theme/colors';
import { IconBubble, Label, Tile, Value } from './styles';

export { StatGrid } from './styles';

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
}: Readonly<StatTileProps>) {
  const button = onClick
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': ariaLabel,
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
    <Tile tint={tint} delayMs={index * 80} clickable={!!onClick} {...button}>
      {icon && <IconBubble>{icon}</IconBubble>}
      <div>
        <Value>{value}</Value>
        <Label>{label}</Label>
      </div>
    </Tile>
  );
}

export default StatTile;
