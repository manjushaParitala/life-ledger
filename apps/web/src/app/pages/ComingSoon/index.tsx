import { EmptyState } from '@life-ledger/ui';
import { COMING_SOON_TEXT } from '../../constants';

export interface ComingSoonProps {
  title: string;
}

export function ComingSoon({ title }: Readonly<ComingSoonProps>) {
  return <EmptyState title={title} message={COMING_SOON_TEXT.message} />;
}

export default ComingSoon;
