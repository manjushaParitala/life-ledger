import type { ReactNode } from 'react';
import { Mascot } from '../Mascot';
import { Message, Title, Wrapper } from './styles';

export interface EmptyStateProps {
  title: string;
  message?: string;
  action?: ReactNode;
}

export function EmptyState({
  title,
  message,
  action,
}: Readonly<EmptyStateProps>) {
  return (
    <Wrapper>
      <Mascot size={140} />
      <Title>{title}</Title>
      {message && <Message>{message}</Message>}
      {action}
    </Wrapper>
  );
}

export default EmptyState;
