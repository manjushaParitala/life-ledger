import { useMemo } from 'react';
import { format, formatDistanceToNowStrict } from 'date-fns';
import LocalHospitalRounded from '@mui/icons-material/LocalHospitalRounded';
import MedicationRounded from '@mui/icons-material/MedicationRounded';
import MonitorHeartRounded from '@mui/icons-material/MonitorHeartRounded';
import EventAvailableRounded from '@mui/icons-material/EventAvailableRounded';
import {
  PageContainer,
  PageHeader,
  RowCard,
  Section,
  SectionStack,
  StatGrid,
  StatTile,
  StatusChip,
} from '@life-ledger/ui';
import { HEALTH_TEXT } from '../../constants';
import {
  getMockAppointments,
  getMockCheckups,
  getMockMedicines,
} from '../../mock-data/health';
import { SOON_DAYS, dueChip } from '../../utils/due';
import { Columns, TimeChip, TimeChips, When } from './styles';

/** Refill reminder threshold for medicines. */
const REFILL_DAYS = 7;

export function Health() {
  const appointments = useMemo(
    () =>
      getMockAppointments().sort((a, b) => a.when.getTime() - b.when.getTime()),
    [],
  );
  const medicines = useMemo(() => getMockMedicines(), []);
  const checkups = useMemo(
    () => getMockCheckups().sort((a, b) => a.due.getTime() - b.due.getTime()),
    [],
  );
  const next = appointments[0];
  const checkupsDue = checkups.filter(
    (c) => dueChip(c.due, SOON_DAYS.health).status !== 'upcoming',
  );

  return (
    <PageContainer>
      <PageHeader title={HEALTH_TEXT.title} subtitle={HEALTH_TEXT.subtitle} />

      <StatGrid>
        <StatTile
          index={0}
          tint="roseSoft"
          icon={<EventAvailableRounded />}
          value={
            next
              ? formatDistanceToNowStrict(next.when, { addSuffix: true })
              : '-'
          }
          label={HEALTH_TEXT.statNext}
        />
        <StatTile
          index={1}
          tint="skySoft"
          icon={<MedicationRounded />}
          value={String(medicines.length)}
          label={HEALTH_TEXT.statMeds}
        />
        <StatTile
          index={2}
          tint="peachSoft"
          icon={<MonitorHeartRounded />}
          value={String(checkupsDue.length)}
          label={HEALTH_TEXT.statCheckups}
        />
      </StatGrid>

      <Section title={HEALTH_TEXT.appointments}>
        <SectionStack>
          {appointments.map((a, i) => {
            const chip = dueChip(a.when, SOON_DAYS.health);
            return (
              <RowCard
                key={a.id}
                index={i}
                icon={<LocalHospitalRounded />}
                tint="roseSoft"
                title={`${a.doctor} · ${a.speciality}`}
                subtitle={`${a.place} · ${a.person}`}
                trailing={
                  <>
                    <When>{format(a.when, 'dd MMM, h:mm a')}</When>
                    <StatusChip status={chip.status} label={chip.label} />
                  </>
                }
              />
            );
          })}
        </SectionStack>
      </Section>

      <Columns>
        <Section title={HEALTH_TEXT.medicines}>
          <SectionStack>
            {medicines.map((m, i) => (
              <RowCard
                key={m.id}
                index={i}
                icon={<MedicationRounded />}
                tint="skySoft"
                title={`${m.name} ${m.dose}`}
                subtitle={`${m.person} · ${HEALTH_TEXT.daysLeft(m.daysLeft)}`}
                trailing={
                  <>
                    <TimeChips>
                      {m.times.map((t) => (
                        <TimeChip key={t}>{t}</TimeChip>
                      ))}
                    </TimeChips>
                    {m.daysLeft <= REFILL_DAYS && (
                      <StatusChip
                        status="soon"
                        label={HEALTH_TEXT.refillSoon}
                      />
                    )}
                  </>
                }
              />
            ))}
          </SectionStack>
        </Section>

        <Section title={HEALTH_TEXT.checkups}>
          <SectionStack>
            {checkups.map((c, i) => {
              const chip = dueChip(c.due, SOON_DAYS.health);
              return (
                <RowCard
                  key={c.id}
                  index={i}
                  icon={<MonitorHeartRounded />}
                  tint="peachSoft"
                  title={c.name}
                  subtitle={`${c.person} · ${format(c.due, 'dd MMM yyyy')}`}
                  trailing={
                    <StatusChip status={chip.status} label={chip.label} />
                  }
                />
              );
            })}
          </SectionStack>
        </Section>
      </Columns>
    </PageContainer>
  );
}

export default Health;
