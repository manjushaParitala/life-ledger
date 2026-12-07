import type { ReactNode } from 'react';
import { Title, TitleRow, Wrapper } from './styles';

export { Grid as SectionGrid, Stack as SectionStack } from './styles';

export interface SectionProps {
  title: string;
  /** Right side of the title row, e.g. a count or link. */
  aside?: ReactNode;
  children: ReactNode;
}

export function Section({ title, aside, children }: Readonly<SectionProps>) {
  return (
    <Wrapper>
      <TitleRow>
        <Title variant="h2">{title}</Title>
        {aside}
      </TitleRow>
      {children}
    </Wrapper>
  );
}

export default Section;
