import type { ReactNode } from 'react';
import type { PastelColor } from '../../styles/Theme/colors';
import {
  IconTile,
  IconWiggle,
  Row,
  StrikeText,
  Subtitle,
  Text,
  Title,
  Trailing,
} from './styles';

export interface RowCardProps {
  title: string;
  subtitle?: string;
  /** Leading icon, shown on a pastel tile. */
  icon?: ReactNode;
  tint?: PastelColor;
  /** Leading control (e.g. a checkbox) shown before the icon. */
  leading?: ReactNode;
  /** Right side: amount, chip, time... */
  trailing?: ReactNode;
  /** Finished items: faded with the title struck through. */
  done?: boolean;
  /** Position in a list, to stagger the entrance. */
  index?: number;
  /** Makes the whole row clickable (Enter/Space work too). */
  onClick?: () => void;
  /** Accessible name when clickable. */
  ariaLabel?: string;
}

/** One line item in a list: icon, title, subtitle, and something on the right. */
export function RowCard({
  title,
  subtitle,
  icon,
  tint = 'lavenderSoft',
  leading,
  trailing,
  done = false,
  index = 0,
  onClick,
  ariaLabel,
}: Readonly<RowCardProps>) {
  return (
    <Row
      delayMs={Math.min(index, 10) * 50}
      muted={done}
      clickable={!!onClick}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {leading}
      {icon && (
        <IconTile tint={tint} delayMs={Math.min(index, 10) * 50}>
          <IconWiggle className="row-icon">{icon}</IconWiggle>
        </IconTile>
      )}
      <Text>
        <Title>
          <StrikeText struck={done}>{title}</StrikeText>
        </Title>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </Text>
      {trailing && <Trailing>{trailing}</Trailing>}
    </Row>
  );
}

export default RowCard;
