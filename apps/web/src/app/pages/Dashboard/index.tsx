import { DueCard, HeroBanner } from '@life-ledger/ui';
import { getGreeting } from '@life-ledger/shared-utils';
import { DASHBOARD_TEXT } from '../../constants';
import { getMockDueItems } from '../../mock-data/dueItems';
import { CardGrid, Page, SectionTitle } from './styles';

export function Dashboard() {
  const items = getMockDueItems();

  return (
    <Page>
      <HeroBanner
        title={`${getGreeting()}!`}
        subtitle={DASHBOARD_TEXT.subtitle(items.length)}
      />
      <section>
        <SectionTitle variant="h2">{DASHBOARD_TEXT.dueSoonTitle}</SectionTitle>
        <CardGrid>
          {items.map((item, index) => (
            <DueCard key={item.id} index={index} {...item} />
          ))}
        </CardGrid>
      </section>
    </Page>
  );
}

export default Dashboard;
