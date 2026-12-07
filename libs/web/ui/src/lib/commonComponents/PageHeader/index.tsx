import type { ReactNode } from 'react';
import { Header, Heading, Subtitle } from './styles';

export { PageContainer } from './styles';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Right-side slot, e.g. a primary button. */
  action?: ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  action,
}: Readonly<PageHeaderProps>) {
  return (
    <Header>
      <div>
        <Heading variant="h1">{title}</Heading>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </div>
      {action}
    </Header>
  );
}

export default PageHeader;
