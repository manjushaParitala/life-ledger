import { useNavigate } from 'react-router-dom';
import ConstructionRounded from '@mui/icons-material/ConstructionRounded';
import BuildRounded from '@mui/icons-material/BuildRounded';
import BrushRounded from '@mui/icons-material/BrushRounded';
import StraightenRounded from '@mui/icons-material/StraightenRounded';
import LightbulbRounded from '@mui/icons-material/LightbulbRounded';
import RadioButtonUncheckedRounded from '@mui/icons-material/RadioButtonUncheckedRounded';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import { Mascot, PageContainer } from '@life-ledger/ui';
import { NAV_ITEMS, ROUTES, WORKBENCH_TEXT } from '../../constants';
import {
  BackButton,
  Chip,
  Feature,
  Features,
  Footer,
  Hero,
  MascotWrap,
  ModuleBadge,
  Orbit,
  Pitch,
  SectionTitle,
  Stage,
  Title,
  Tool,
} from './styles';

const TOOLS = [BuildRounded, BrushRounded, StraightenRounded, LightbulbRounded];

export interface WorkbenchProps {
  /** Route of the module being built, e.g. '/bills'. */
  path: string;
}

/** Placeholder for a module that is still being built. */
export function Workbench({ path }: Readonly<WorkbenchProps>) {
  const navigate = useNavigate();
  const item = NAV_ITEMS.find((i) => i.path === path);
  const copy = WORKBENCH_TEXT.modules[path];
  if (!item || !copy) return null;
  const { label, Icon, tint } = item;

  return (
    <PageContainer>
      <Hero tint={tint}>
        <div>
          <Chip>
            <ConstructionRounded />
            {WORKBENCH_TEXT.chip}
          </Chip>
          <Title variant="h1">{WORKBENCH_TEXT.title(label)}</Title>
          <Pitch>{copy.pitch}</Pitch>
        </div>
        <Stage aria-hidden>
          <Orbit>
            {TOOLS.map((T, i) => (
              <Tool key={i} angle={(360 / TOOLS.length) * i}>
                <span>
                  <T />
                </span>
              </Tool>
            ))}
          </Orbit>
          <MascotWrap>
            <Mascot size={110} />
          </MascotWrap>
          <ModuleBadge tint={tint}>
            <Icon />
          </ModuleBadge>
        </Stage>
      </Hero>

      <SectionTitle variant="h2">{WORKBENCH_TEXT.buildingTitle}</SectionTitle>
      <Features>
        {copy.features.map((f, i) => (
          <Feature key={f} delayMs={200 + i * 90}>
            <RadioButtonUncheckedRounded />
            {f}
          </Feature>
        ))}
      </Features>

      <Footer>
        <BackButton
          variant="contained"
          startIcon={<ArrowBackRounded />}
          onClick={() => navigate(ROUTES.home)}
        >
          {WORKBENCH_TEXT.back}
        </BackButton>
        <span>{WORKBENCH_TEXT.meanwhile}</span>
      </Footer>
    </PageContainer>
  );
}

export default Workbench;
