import type { ReactNode } from 'react';
import { Mascot } from '../Mascot';
import { Banner, Heading, Illustration, Subtitle, Text } from './styles';

export interface HeroBannerProps {
  title: string;
  subtitle?: string;
  illustration?: ReactNode;
}

export function HeroBanner({
  title,
  subtitle,
  illustration = <Mascot />,
}: Readonly<HeroBannerProps>) {
  return (
    <Banner>
      <Text>
        <Heading variant="h1">{title}</Heading>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </Text>
      <Illustration>{illustration}</Illustration>
    </Banner>
  );
}

export default HeroBanner;
