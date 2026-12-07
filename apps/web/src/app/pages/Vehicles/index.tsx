import { useMemo } from 'react';
import DirectionsCarRounded from '@mui/icons-material/DirectionsCarRounded';
import TwoWheelerRounded from '@mui/icons-material/TwoWheelerRounded';
import { PageContainer, PageHeader, StatusChip } from '@life-ledger/ui';
import { formatDate } from '@life-ledger/shared-utils';
import { VEHICLES_TEXT } from '../../constants';
import { getMockVehicles } from '../../mock-data/vehicles';
import { SOON_DAYS, dueChip } from '../../utils/due';
import {
  Avatar,
  Head,
  Name,
  Odometer,
  Plate,
  Renewal,
  RenewalLabel,
  RenewalMeta,
  RenewalText,
  VehicleCard,
  VehicleGrid,
} from './styles';

export function Vehicles() {
  const vehicles = useMemo(() => getMockVehicles(), []);

  return (
    <PageContainer>
      <PageHeader
        title={VEHICLES_TEXT.title}
        subtitle={VEHICLES_TEXT.subtitle}
      />

      <VehicleGrid>
        {vehicles.map((v, i) => (
          <VehicleCard key={v.id} delayMs={i * 120}>
            <Head>
              <Avatar>
                {v.type === 'car' ? (
                  <DirectionsCarRounded />
                ) : (
                  <TwoWheelerRounded />
                )}
              </Avatar>
              <div>
                <Name>{v.name}</Name>
                <Plate>{v.registration}</Plate>
              </div>
              <Odometer>
                {VEHICLES_TEXT.odometer}
                <strong>
                  {v.odometerKm.toLocaleString('en-IN')} {VEHICLES_TEXT.km}
                </strong>
              </Odometer>
            </Head>

            {[...v.renewals]
              .sort((a, b) => a.due.getTime() - b.due.getTime())
              .map((r) => {
                const chip = dueChip(r.due, SOON_DAYS.renewals);
                return (
                  <Renewal key={r.label}>
                    <RenewalText>
                      <RenewalLabel>{r.label}</RenewalLabel>
                      <RenewalMeta>
                        {formatDate(r.due)}
                        {r.note ? ` · ${r.note}` : ''}
                      </RenewalMeta>
                    </RenewalText>
                    <StatusChip status={chip.status} label={chip.label} />
                  </Renewal>
                );
              })}
          </VehicleCard>
        ))}
      </VehicleGrid>
    </PageContainer>
  );
}

export default Vehicles;
