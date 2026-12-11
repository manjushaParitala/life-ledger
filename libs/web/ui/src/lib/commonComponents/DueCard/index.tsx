import {
  formatCurrency,
  formatDate,
  getDueInfo,
  getDueLabel,
} from '@life-ledger/shared-utils';
import { StatusChip } from '../StatusChip';
import {
  AccentStrip,
  Body,
  Bubble,
  CardRoot,
  Category,
  Liquid,
  LiquidBody,
  Meta,
  Title,
  Wave,
} from './styles';

/** Liquid starts this far up for something still far off, in %. */
const MIN_LEVEL = 10;
/** Highest it rises, so the wavy surface stays visible, in %. */
const MAX_LEVEL = 88;
const BUBBLES = [
  { x: 18, delayS: 0, size: 8 },
  { x: 52, delayS: 0.9, size: 6 },
  { x: 78, delayS: 1.7, size: 9 },
];

/**
 * How full the card is: empty-ish when the date is `horizonDays` away,
 * rising day by day, brimming once it's due or overdue.
 */
export const liquidLevel = (days: number, horizonDays: number) => {
  if (days <= 0) return MAX_LEVEL;
  const closeness = 1 - Math.min(days, horizonDays) / horizonDays;
  return Math.round(MIN_LEVEL + closeness * (MAX_LEVEL - MIN_LEVEL));
};

export interface DueCardProps {
  title: string;
  category: string;
  /** null for "no due date": shown calm, without a countdown or liquid. */
  due: Date | null;
  amount?: number;
  /** Stagger the entrance animation when rendering a list. */
  index?: number;
  /** Days ahead that count as \"soon\" (default 3). */
  soonWindowDays?: number;
  /**
   * Fill the card with liquid that rises as the date nears, over this many
   * days. Leave out for a plain card.
   */
  liquidHorizonDays?: number;
  /** Chip text when there is no due date. */
  noDueLabel?: string;
}

export function DueCard({
  title,
  category,
  due,
  amount,
  index = 0,
  soonWindowDays,
  liquidHorizonDays,
  noDueLabel = 'No due date',
}: Readonly<DueCardProps>) {
  const info = due
    ? getDueInfo(due, new Date(), soonWindowDays)
    : ({ status: 'upcoming', days: Infinity } as const);
  const delay = index * 90;
  const meta = [
    due ? formatDate(due) : null,
    amount === undefined ? null : formatCurrency(amount),
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <CardRoot delayMs={delay}>
      {due && liquidHorizonDays && (
        <Liquid
          level={liquidLevel(info.days, liquidHorizonDays)}
          status={info.status}
          delayMs={delay}
          aria-hidden
        >
          <LiquidBody className="due-liquid-body" status={info.status}>
            <Wave status={info.status} back className="due-wave" />
            <Wave status={info.status} className="due-wave" />
            {info.status === 'overdue' &&
              BUBBLES.map((b) => <Bubble key={b.x} {...b} />)}
          </LiquidBody>
        </Liquid>
      )}
      <AccentStrip status={info.status} />
      <Body>
        <Category>{category}</Category>
        <Title>{title}</Title>
        <Meta>{meta}</Meta>
        <StatusChip
          status={info.status}
          label={due ? getDueLabel(info) : noDueLabel}
        />
      </Body>
    </CardRoot>
  );
}

export default DueCard;
