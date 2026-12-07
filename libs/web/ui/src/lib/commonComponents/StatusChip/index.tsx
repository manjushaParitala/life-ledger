import type { DueStatus } from '@life-ledger/shared-utils';
import { StyledChip } from './styles';

export interface StatusChipProps {
  status: DueStatus;
  label: string;
}

export function StatusChip({ status, label }: Readonly<StatusChipProps>) {
  return <StyledChip status={status} label={label} size="small" />;
}

export { statusColors } from './styles';
export default StatusChip;
