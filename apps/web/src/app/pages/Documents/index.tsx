import { useMemo, useState } from 'react';
import { differenceInCalendarDays } from 'date-fns';
import BadgeRounded from '@mui/icons-material/BadgeRounded';
import HealthAndSafetyRounded from '@mui/icons-material/HealthAndSafetyRounded';
import VerifiedRounded from '@mui/icons-material/VerifiedRounded';
import DirectionsCarRounded from '@mui/icons-material/DirectionsCarRounded';
import HomeWorkRounded from '@mui/icons-material/HomeWorkRounded';
import MedicalInformationRounded from '@mui/icons-material/MedicalInformationRounded';
import FolderRounded from '@mui/icons-material/FolderRounded';
import HourglassBottomRounded from '@mui/icons-material/HourglassBottomRounded';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import {
  ChipRow,
  FilterChip,
  PageContainer,
  PageHeader,
  SectionGrid,
  StatGrid,
  StatTile,
  StatusChip,
  type PastelColor,
} from '@life-ledger/ui';
import { formatDate } from '@life-ledger/shared-utils';
import { DOCUMENTS_TEXT } from '../../constants';
import { getMockDocuments, type DocumentKind } from '../../mock-data/documents';
import { SOON_DAYS, dueChip } from '../../utils/due';
import {
  DocCard,
  FileBadge,
  Footer,
  KindTile,
  Meta,
  Name,
  TopRow,
} from './styles';

const KIND_STYLE: Record<
  DocumentKind,
  { Icon: typeof BadgeRounded; tint: PastelColor }
> = {
  identity: { Icon: BadgeRounded, tint: 'lavenderSoft' },
  insurance: { Icon: HealthAndSafetyRounded, tint: 'mintSoft' },
  warranty: { Icon: VerifiedRounded, tint: 'skySoft' },
  vehicle: { Icon: DirectionsCarRounded, tint: 'roseSoft' },
  property: { Icon: HomeWorkRounded, tint: 'peachSoft' },
  medical: { Icon: MedicalInformationRounded, tint: 'butterSoft' },
};

type Filter = DocumentKind | 'all';

export function Documents() {
  const docs = useMemo(() => getMockDocuments(), []);
  const [filter, setFilter] = useState<Filter>('all');
  const today = new Date();

  const days = (d?: Date) =>
    d ? differenceInCalendarDays(d, today) : Infinity;
  const expiring = docs.filter(
    (d) => days(d.expires) >= 0 && days(d.expires) <= SOON_DAYS.documents,
  );
  const expired = docs.filter((d) => days(d.expires) < 0);
  const kinds = [...new Set(docs.map((d) => d.kind))];
  const visible = docs.filter((d) => filter === 'all' || d.kind === filter);

  return (
    <PageContainer>
      <PageHeader
        title={DOCUMENTS_TEXT.title}
        subtitle={DOCUMENTS_TEXT.subtitle}
      />

      <StatGrid>
        <StatTile
          index={0}
          tint="lavenderSoft"
          icon={<FolderRounded />}
          value={String(docs.length)}
          label={DOCUMENTS_TEXT.statTotal}
        />
        <StatTile
          index={1}
          tint="peachSoft"
          icon={<HourglassBottomRounded />}
          value={String(expiring.length)}
          label={DOCUMENTS_TEXT.statExpiring}
        />
        <StatTile
          index={2}
          tint="roseSoft"
          icon={<ErrorOutlineRounded />}
          value={String(expired.length)}
          label={DOCUMENTS_TEXT.statExpired}
        />
      </StatGrid>

      <ChipRow>
        <FilterChip
          label={DOCUMENTS_TEXT.all}
          active={filter === 'all'}
          onClick={() => setFilter('all')}
        />
        {kinds.map((k) => (
          <FilterChip
            key={k}
            label={DOCUMENTS_TEXT.kinds[k]}
            active={filter === k}
            onClick={() => setFilter(k)}
          />
        ))}
      </ChipRow>

      <SectionGrid min={230}>
        {visible.map((d, i) => {
          const { Icon, tint } = KIND_STYLE[d.kind];
          const chip = d.expires
            ? dueChip(d.expires, SOON_DAYS.documents)
            : null;
          return (
            <DocCard key={`${filter}-${d.id}`} delayMs={i * 60}>
              <TopRow>
                <KindTile tint={tint}>
                  <Icon />
                </KindTile>
                <FileBadge>{d.fileType}</FileBadge>
              </TopRow>
              <Name>{d.name}</Name>
              <Meta>
                {DOCUMENTS_TEXT.kinds[d.kind]} · {d.holder}
              </Meta>
              {d.expires && (
                <Meta>
                  {chip?.status === 'overdue'
                    ? DOCUMENTS_TEXT.expired
                    : DOCUMENTS_TEXT.expires}{' '}
                  {formatDate(d.expires)}
                </Meta>
              )}
              <Footer>
                {chip ? (
                  <StatusChip status={chip.status} label={chip.label} />
                ) : (
                  <StatusChip
                    status="upcoming"
                    label={DOCUMENTS_TEXT.noExpiry}
                  />
                )}
              </Footer>
            </DocCard>
          );
        })}
      </SectionGrid>
    </PageContainer>
  );
}

export default Documents;
