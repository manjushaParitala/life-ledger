import {
  formatCurrency,
  formatDate,
  getDueInfo,
  getDueLabel,
} from '@life-ledger/shared-utils';
import { StatusChip } from '../StatusChip';
import { AccentStrip, Body, CardRoot, Category, Meta, Title } from './styles';

export interface DueCardProps {
  title: string;
  category: string;
  due: Date;
  amount?: number;
  /** Stagger the entrance animation when rendering a list. */
  index?: number;
  /** Days ahead that count as \"soon\" (default 3). */
  soonWindowDays?: number;
}

export function DueCard({
  title,
  category,
  due,
  amount,
  index = 0,
  soonWindowDays,
}: Readonly<DueCardProps>) {
  const info = getDueInfo(due, new Date(), soonWindowDays);
  const meta = [
    formatDate(due),
    amount === undefined ? null : formatCurrency(amount),
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <CardRoot delayMs={index * 120}>
      <AccentStrip status={info.status} />
      <Body>
        <Category>{category}</Category>
        <Title>{title}</Title>
        <Meta>{meta}</Meta>
        <StatusChip status={info.status} label={getDueLabel(info)} />
      </Body>
    </CardRoot>
  );
}

export default DueCard;
