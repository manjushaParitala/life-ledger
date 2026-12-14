import type { ReactNode } from 'react';
import { Mascot } from '../Mascot';
import {
  Actions,
  Banner,
  Heading,
  Illustration,
  Subtitle,
  Text,
} from './styles';

export interface HeroBannerProps {
  title: string;
  subtitle?: string;
  illustration?: ReactNode;
  /** Buttons under the subtitle, e.g. quick-add shortcuts. */
  actions?: ReactNode;
}

export function HeroBanner({
  title,
  subtitle,
  illustration = <Mascot />,
  actions,
}: Readonly<HeroBannerProps>) {
  return (
    <Banner>
      <Text>
        <Heading variant="h1">{title}</Heading>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
        {actions && <Actions>{actions}</Actions>}
      </Text>
      <Illustration>{illustration}</Illustration>
    </Banner>
  );
}

export default HeroBanner;
