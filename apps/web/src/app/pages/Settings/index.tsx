import { useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getGreeting } from '@life-ledger/shared-utils';
import CheckRounded from '@mui/icons-material/CheckRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import CloudDownloadRounded from '@mui/icons-material/CloudDownloadRounded';
import DarkModeRounded from '@mui/icons-material/DarkModeRounded';
import DevicesRounded from '@mui/icons-material/DevicesRounded';
import DownloadRounded from '@mui/icons-material/DownloadRounded';
import InfoRounded from '@mui/icons-material/InfoRounded';
import LightModeRounded from '@mui/icons-material/LightModeRounded';
import PaletteRounded from '@mui/icons-material/PaletteRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import MotionPhotosOffRounded from '@mui/icons-material/MotionPhotosOffRounded';
import RestartAltRounded from '@mui/icons-material/RestartAltRounded';
import ShieldRounded from '@mui/icons-material/ShieldRounded';
import DeleteSweepRounded from '@mui/icons-material/DeleteSweepRounded';
import PersonRounded from '@mui/icons-material/PersonRounded';
import ReceiptRounded from '@mui/icons-material/ReceiptRounded';
import SettingsBrightnessRounded from '@mui/icons-material/SettingsBrightnessRounded';
import StickyNote2Rounded from '@mui/icons-material/StickyNote2Rounded';
import WifiTetheringRounded from '@mui/icons-material/WifiTetheringRounded';
import { FONT_SIZES, FONT_STYLES } from '@life-ledger/shared-types';
import {
  ACCENT_COLORS,
  FONT_FAMILIES,
  Mascot,
  PageContainer,
  PageHeader,
  type PastelColor,
} from '@life-ledger/ui';
import { SETTINGS_TEXT } from '../../constants';
import { expensesApi } from '../../services/expensesApi';
import { notesApi } from '../../services/notesApi';
import { tasksApi } from '../../services/tasksApi';
import { checkApiHealth, downloadBackup } from '../../services/dataExport';
import {
  DISPLAY_NAME_MAX,
  THEME_MODES,
  useSettings,
  type Settings as Prefs,
  type ThemeMode,
} from '../../settings/SettingsContext';
import {
  AboutLabel,
  AboutRow,
  Avatar,
  Card,
  CardHeader,
  CardSubtitle,
  CardTitle,
  CountChip,
  CountChips,
  DataRow,
  ExportButton,
  Feedback,
  FontGrid,
  FontName,
  FontOption,
  FontSample,
  Greeting,
  Hero,
  HeroHint,
  HeroMascot,
  HeroText,
  IconTile,
  NameInput,
  OptionHint,
  OptionLabel,
  Preview,
  SelectedBadge,
  PastelSwitch,
  ResetButton,
  SignOff,
  SmallTile,
  Stack,
  Status,
  SubLabel,
  Swatch,
  Swatches,
  ThemeGrid,
  ThemeOption,
  ToggleRow,
  ToggleText,
  Twinkle,
} from './styles';

const THEME_ICONS: Record<ThemeMode, typeof LightModeRounded> = {
  light: LightModeRounded,
  dark: DarkModeRounded,
  system: SettingsBrightnessRounded,
};

/** Sparkles around the avatar: position and colour of each. */
const TWINKLES: { top: number; left: number; tint: PastelColor }[] = [
  { top: -6, left: 70, tint: 'butter' },
  { top: 64, left: -8, tint: 'peach' },
  { top: 74, left: 76, tint: 'mint' },
];

interface SettingsCardProps {
  index: number;
  tint: PastelColor;
  icon: ReactNode;
  title: string;
  subtitle: string;
  children: ReactNode;
}

function SettingsCard({
  index,
  tint,
  icon,
  title,
  subtitle,
  children,
}: Readonly<SettingsCardProps>) {
  return (
    <Card index={index} tint={`${tint}Soft` as PastelColor}>
      <CardHeader>
        <IconTile tint={tint} className="card-icon">
          {icon}
        </IconTile>
        <div>
          <CardTitle variant="h2">{title}</CardTitle>
          <CardSubtitle>{subtitle}</CardSubtitle>
        </div>
      </CardHeader>
      {children}
    </Card>
  );
}

type SwitchKey = 'celebrations' | 'reduceMotion' | 'confirmDelete';

interface ToggleProps {
  setting: SwitchKey;
  tint: PastelColor;
  icon: ReactNode;
  label: string;
  hint: string;
  settings: Prefs;
  update: (patch: Partial<Prefs>) => void;
}

/** One on/off preference: icon, label, hint and a switch. */
function Toggle({
  setting,
  tint,
  icon,
  label,
  hint,
  settings,
  update,
}: Readonly<ToggleProps>) {
  const id = `setting-${setting}`;
  return (
    <ToggleRow htmlFor={id}>
      <SmallTile tint={tint}>{icon}</SmallTile>
      <ToggleText>
        <AboutLabel>{label}</AboutLabel>
        <CardSubtitle>{hint}</CardSubtitle>
      </ToggleText>
      <PastelSwitch
        id={id}
        checked={settings[setting]}
        onChange={(e) => update({ [setting]: e.target.checked })}
      />
    </ToggleRow>
  );
}

export function Settings() {
  const { settings, update, reset } = useSettings();
  const [resetDone, setResetDone] = useState(false);
  const [exportState, setExportState] = useState<
    'idle' | 'busy' | 'done' | 'failed'
  >('idle');

  const api = useQuery({
    queryKey: ['api-health'],
    queryFn: checkApiHealth,
    retry: false,
  });
  const counts = useQuery({
    queryKey: ['backup-counts'],
    queryFn: async () => {
      const [tasks, notes, expenses] = await Promise.all([
        tasksApi.list(),
        notesApi.list(),
        expensesApi.list(),
      ]);
      return {
        tasks: tasks.length,
        notes: notes.length,
        expenses: expenses.length,
      };
    },
  });

  const exportData = async () => {
    setExportState('busy');
    try {
      await downloadBackup();
      setExportState('done');
    } catch {
      setExportState('failed');
    }
  };

  const name = settings.displayName.trim();
  let apiTone: 'pending' | 'ok' | 'down' = 'down';
  if (api.isPending) apiTone = 'pending';
  else if (api.isSuccess) apiTone = 'ok';
  const apiLabel = {
    pending: SETTINGS_TEXT.apiChecking,
    ok: SETTINGS_TEXT.apiOk,
    down: SETTINGS_TEXT.apiDown,
  }[apiTone];

  return (
    <PageContainer>
      <PageHeader
        title={SETTINGS_TEXT.title}
        subtitle={SETTINGS_TEXT.subtitle}
      />

      <Hero>
        <Avatar aria-hidden>
          {name ? name[0].toUpperCase() : <PersonRounded />}
          {TWINKLES.map((t, i) => (
            <Twinkle
              key={t.tint}
              tint={t.tint}
              index={i}
              style={{ top: t.top, left: t.left }}
            />
          ))}
        </Avatar>
        <HeroText>
          <Greeting aria-live="polite">
            {getGreeting()}
            {name ? `, ${name}` : ''}!
          </Greeting>
          <HeroHint>{SETTINGS_TEXT.heroHint}</HeroHint>
          <NameInput
            placeholder={SETTINGS_TEXT.namePlaceholder}
            value={settings.displayName}
            onChange={(e) => update({ displayName: e.target.value })}
            inputProps={{
              maxLength: DISPLAY_NAME_MAX,
              'aria-label': SETTINGS_TEXT.nameLabel,
            }}
          />
        </HeroText>
        <HeroMascot>
          <Mascot size={110} />
        </HeroMascot>
      </Hero>

      <Stack>
        <SettingsCard
          index={0}
          tint="lavender"
          icon={<PaletteRounded />}
          title={SETTINGS_TEXT.appearance}
          subtitle={SETTINGS_TEXT.appearanceHint}
        >
          <ThemeGrid role="radiogroup" aria-label={SETTINGS_TEXT.themeLabel}>
            {THEME_MODES.map((mode) => {
              const Icon = THEME_ICONS[mode];
              const text = SETTINGS_TEXT.themes[mode];
              const selected = settings.themeMode === mode;
              return (
                <ThemeOption
                  key={mode}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  selected={selected}
                  onClick={() => update({ themeMode: mode })}
                >
                  {selected && (
                    <SelectedBadge>
                      <CheckRounded />
                    </SelectedBadge>
                  )}
                  <Preview mode={mode} aria-hidden />
                  <OptionLabel>
                    <Icon className="option-icon" />
                    {text.label}
                  </OptionLabel>
                  <OptionHint>{text.hint}</OptionHint>
                </ThemeOption>
              );
            })}
          </ThemeGrid>

          <SubLabel id="font-style-label">
            {SETTINGS_TEXT.fontStyleLabel}
          </SubLabel>
          <FontGrid role="radiogroup" aria-labelledby="font-style-label">
            {FONT_STYLES.map((fontStyle) => {
              const selected = settings.fontStyle === fontStyle;
              const text = SETTINGS_TEXT.fontStyles[fontStyle];
              return (
                <FontOption
                  key={fontStyle}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  selected={selected}
                  onClick={() => update({ fontStyle })}
                >
                  <FontSample
                    style={{
                      fontFamily: FONT_FAMILIES[fontStyle],
                      fontSize: 26,
                    }}
                  >
                    {text.sample}
                  </FontSample>
                  <FontName>{text.label}</FontName>
                </FontOption>
              );
            })}
          </FontGrid>

          <SubLabel id="font-size-label">
            {SETTINGS_TEXT.fontSizeLabel}
          </SubLabel>
          <FontGrid role="radiogroup" aria-labelledby="font-size-label">
            {FONT_SIZES.map((fontSize, i) => {
              const selected = settings.fontSize === fontSize;
              return (
                <FontOption
                  key={fontSize}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  selected={selected}
                  onClick={() => update({ fontSize })}
                >
                  <FontSample style={{ fontSize: 16 + i * 5 }}>A</FontSample>
                  <FontName>{SETTINGS_TEXT.fontSizes[fontSize]}</FontName>
                </FontOption>
              );
            })}
          </FontGrid>

          <SubLabel id="accent-label">{SETTINGS_TEXT.accentLabel}</SubLabel>
          <Swatches role="radiogroup" aria-labelledby="accent-label">
            {ACCENT_COLORS.map((accent) => {
              const selected = settings.accent === accent;
              return (
                <Swatch
                  key={accent}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={SETTINGS_TEXT.accents[accent]}
                  title={SETTINGS_TEXT.accents[accent]}
                  tint={accent}
                  selected={selected}
                  onClick={() => update({ accent })}
                >
                  {selected && <CheckRounded />}
                </Swatch>
              );
            })}
          </Swatches>
        </SettingsCard>

        <SettingsCard
          index={1}
          tint="peach"
          icon={<AutoAwesomeRounded />}
          title={SETTINGS_TEXT.motion}
          subtitle={SETTINGS_TEXT.motionHint}
        >
          <Toggle
            setting="celebrations"
            tint="butterSoft"
            icon={<AutoAwesomeRounded />}
            label={SETTINGS_TEXT.celebrations}
            hint={SETTINGS_TEXT.celebrationsHint}
            settings={settings}
            update={update}
          />
          <Toggle
            setting="reduceMotion"
            tint="skySoft"
            icon={<MotionPhotosOffRounded />}
            label={SETTINGS_TEXT.reduceMotion}
            hint={SETTINGS_TEXT.reduceMotionHint}
            settings={settings}
            update={update}
          />
        </SettingsCard>

        <SettingsCard
          index={2}
          tint="rose"
          icon={<ShieldRounded />}
          title={SETTINGS_TEXT.safety}
          subtitle={SETTINGS_TEXT.safetyHint}
        >
          <Toggle
            setting="confirmDelete"
            tint="roseSoft"
            icon={<DeleteSweepRounded />}
            label={SETTINGS_TEXT.confirmDelete}
            hint={SETTINGS_TEXT.confirmDeleteHint}
            settings={settings}
            update={update}
          />
        </SettingsCard>

        <SettingsCard
          index={3}
          tint="mint"
          icon={<CloudDownloadRounded />}
          title={SETTINGS_TEXT.data}
          subtitle={SETTINGS_TEXT.dataHint}
        >
          <DataRow>
            <CountChips>
              {counts.data && (
                <>
                  <CountChip tint="mintSoft">
                    <CheckCircleRounded />
                    {SETTINGS_TEXT.counts.tasks(counts.data.tasks)}
                  </CountChip>
                  <CountChip tint="peachSoft">
                    <StickyNote2Rounded />
                    {SETTINGS_TEXT.counts.notes(counts.data.notes)}
                  </CountChip>
                  <CountChip tint="skySoft">
                    <ReceiptRounded />
                    {SETTINGS_TEXT.counts.expenses(counts.data.expenses)}
                  </CountChip>
                </>
              )}
            </CountChips>
            <ExportButton
              variant="contained"
              startIcon={<DownloadRounded />}
              disabled={exportState === 'busy'}
              onClick={exportData}
            >
              {exportState === 'busy'
                ? SETTINGS_TEXT.exporting
                : SETTINGS_TEXT.exportButton}
            </ExportButton>
          </DataRow>
          {exportState === 'done' && (
            <Feedback tone="ok" role="status">
              {SETTINGS_TEXT.exported}
            </Feedback>
          )}
          {exportState === 'failed' && (
            <Feedback tone="down" role="alert">
              {SETTINGS_TEXT.exportFailed}
            </Feedback>
          )}
        </SettingsCard>

        <SettingsCard
          index={4}
          tint="sky"
          icon={<InfoRounded />}
          title={SETTINGS_TEXT.about}
          subtitle={SETTINGS_TEXT.aboutHint}
        >
          <AboutRow>
            <SmallTile tint="mintSoft">
              <WifiTetheringRounded />
            </SmallTile>
            <AboutLabel>{SETTINGS_TEXT.apiStatus}</AboutLabel>
            <Status tone={apiTone} aria-live="polite">
              {apiLabel}
            </Status>
          </AboutRow>
          <AboutRow>
            <SmallTile tint="peachSoft">
              <DevicesRounded />
            </SmallTile>
            <AboutLabel>{SETTINGS_TEXT.storage}</AboutLabel>
            <CardSubtitle>{SETTINGS_TEXT.storageValue}</CardSubtitle>
          </AboutRow>
          <AboutRow>
            <SmallTile tint="lavenderSoft">
              <RestartAltRounded />
            </SmallTile>
            <ToggleText>
              <AboutLabel>{SETTINGS_TEXT.reset}</AboutLabel>
              <CardSubtitle>{SETTINGS_TEXT.resetHint}</CardSubtitle>
            </ToggleText>
            <ResetButton
              variant="outlined"
              onClick={() => {
                reset();
                setResetDone(true);
              }}
            >
              {SETTINGS_TEXT.resetButton}
            </ResetButton>
          </AboutRow>
          {resetDone && (
            <Feedback tone="ok" role="status">
              {SETTINGS_TEXT.resetDone}
            </Feedback>
          )}
        </SettingsCard>
      </Stack>

      <SignOff>{SETTINGS_TEXT.signOff}</SignOff>
    </PageContainer>
  );
}

export default Settings;
