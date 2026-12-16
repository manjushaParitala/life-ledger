import { Button, InputBase, Switch, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import {
  darkPastel,
  float,
  hop,
  pastel,
  popIn,
  radius,
  reducedMotion,
  riseIn,
  twinkle,
  wiggle,
  type PastelColor,
  type PastelPalette,
} from '@life-ledger/ui';

const forward = (p: string) =>
  !['tint', 'index', 'selected', 'mode', 'tone'].includes(p);

/* ---------- Profile hero ---------- */

export const Hero = styled('section')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(3),
  padding: theme.spacing(3),
  overflow: 'hidden',
  borderRadius: radius(theme, 1.5),
  backgroundImage: `linear-gradient(120deg, ${theme.palette.pastel.lavenderSoft} 0%, ${theme.palette.pastel.peachSoft} 100%)`,
  animation: `${riseIn} .4s ease-out both`,
  [theme.breakpoints.up('md')]: { padding: theme.spacing(4) },
  ...reducedMotion,
}));

/** Big round initial that floats gently, with sparkles around it. */
export const Avatar = styled('span')(({ theme }) => ({
  position: 'relative',
  flexShrink: 0,
  width: 84,
  height: 84,
  display: 'grid',
  placeItems: 'center',
  borderRadius: '50%',
  fontSize: 36,
  fontWeight: 800,
  color: theme.palette.primary.contrastText,
  backgroundColor: theme.palette.pastel.lavender,
  boxShadow: `0 10px 24px ${alpha(theme.palette.pastel.lavender, 0.45)}`,
  animation: `${float} 4s ease-in-out infinite`,
  '& svg': { fontSize: 40 },
  ...reducedMotion,
}));

export const Twinkle = styled('span', { shouldForwardProp: forward })<{
  tint: PastelColor;
  index: number;
}>(({ theme, tint, index }) => ({
  position: 'absolute',
  width: 12,
  height: 12,
  backgroundColor: theme.palette.pastel[tint],
  clipPath:
    'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)',
  animation: `${twinkle} 2.4s ease-in-out ${index * 0.6}s infinite`,
  ...reducedMotion,
}));

export const HeroText = styled('div')({ flexGrow: 1, minWidth: 0 });

export const Greeting = styled(Typography)({
  fontSize: 28,
  fontWeight: 800,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const HeroHint = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(0.5, 0, 1.5),
  color: theme.palette.text.secondary,
}));

export const NameInput = styled(InputBase)(({ theme }) => ({
  width: '100%',
  maxWidth: 340,
  padding: theme.spacing(1, 2),
  fontSize: 16,
  fontWeight: 700,
  borderRadius: 999,
  backgroundColor: theme.palette.background.paper,
  border: `1.5px solid transparent`,
  transition: 'border-color .2s, box-shadow .2s',
  '&.Mui-focused': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

export const HeroMascot = styled('div')(({ theme }) => ({
  display: 'none',
  flexShrink: 0,
  [theme.breakpoints.up('sm')]: { display: 'block' },
}));

/* ---------- Section cards ---------- */

export const Stack = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(2.5),
}));

/** Card washed with its section's pastel, rising in one after another. */
export const Card = styled('section', { shouldForwardProp: forward })<{
  tint: PastelColor;
  index: number;
}>(({ theme, tint, index }) => ({
  padding: theme.spacing(2.5),
  borderRadius: radius(theme, 1.25),
  backgroundColor: theme.palette.background.paper,
  backgroundImage: `linear-gradient(135deg, ${theme.palette.pastel[tint]} 0%, ${theme.palette.background.paper} 55%)`,
  boxShadow: `0 4px 14px ${alpha(theme.palette.pastel.lavender, 0.1)}`,
  animation: `${riseIn} .4s ease-out ${(index + 1) * 90}ms both`,
  '&:hover .card-icon': { animation: `${wiggle} 1.2s ease-in-out` },
  ...reducedMotion,
}));

export const CardHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(2),
}));

export const IconTile = styled('span', { shouldForwardProp: forward })<{
  tint: PastelColor;
}>(({ theme, tint }) => ({
  display: 'grid',
  placeItems: 'center',
  width: 40,
  height: 40,
  flexShrink: 0,
  borderRadius: 12,
  color: theme.palette.primary.contrastText,
  backgroundColor: theme.palette.pastel[tint],
}));

export const CardTitle = styled(Typography)({ fontSize: 18, fontWeight: 800 });

export const CardSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: 13,
  color: theme.palette.text.secondary,
}));

/* ---------- Theme picker ---------- */

export const ThemeGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(1.5),
  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
}));

export const ThemeOption = styled('button', { shouldForwardProp: forward })<{
  selected: boolean;
}>(({ theme, selected }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.75),
  padding: theme.spacing(1.25),
  textAlign: 'left',
  font: 'inherit',
  color: 'inherit',
  cursor: 'pointer',
  borderRadius: radius(theme),
  border: `2px solid ${selected ? theme.palette.primary.main : theme.palette.divider}`,
  backgroundColor: theme.palette.background.paper,
  boxShadow: selected
    ? `0 8px 20px ${alpha(theme.palette.primary.main, 0.25)}`
    : 'none',
  transition: 'transform .2s, border-color .2s, box-shadow .2s',
  '&:hover': { transform: 'translateY(-3px)' },
  '&:hover .option-icon': { animation: `${hop} .5s ease` },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
  ...reducedMotion,
}));

/** Tick badge on the chosen theme; pops in when picked. */
export const SelectedBadge = styled('span')(({ theme }) => ({
  position: 'absolute',
  top: -8,
  right: -8,
  width: 24,
  height: 24,
  display: 'grid',
  placeItems: 'center',
  borderRadius: '50%',
  color: theme.palette.primary.contrastText,
  backgroundColor: theme.palette.pastel.mint,
  boxShadow: `0 4px 10px ${alpha(theme.palette.pastel.mint, 0.5)}`,
  animation: `${popIn} .3s ease-out`,
  '& svg': { fontSize: 16 },
  ...reducedMotion,
}));

const previewColors = { light: pastel, dark: darkPastel } as const;

/** A tiny drawing of the app: sidebar, a heading bar, a card, two dots. */
const miniApp = (p: PastelPalette) => ({
  backgroundColor: p.canvas,
  backgroundImage: [
    `radial-gradient(circle at 76% 28%, ${p.mint} 0 6px, transparent 7px)`,
    `radial-gradient(circle at 89% 28%, ${p.peach} 0 6px, transparent 7px)`,
    `linear-gradient(${p.lavender}, ${p.lavender})`,
    `linear-gradient(${p.white}, ${p.white})`,
    `linear-gradient(${p.white}, ${p.white})`,
  ].join(','),
  backgroundSize: '100% 100%, 100% 100%, 36% 8px, 58% 42%, 22% 100%',
  backgroundPosition: '0 0, 0 0, 36% 22%, 92% 80%, 0 0',
  backgroundRepeat: 'no-repeat',
});

export const Preview = styled('span', { shouldForwardProp: forward })<{
  mode: 'light' | 'dark' | 'system';
}>(({ theme, mode }) => ({
  position: 'relative',
  display: 'block',
  height: 84,
  overflow: 'hidden',
  borderRadius: radius(theme, 0.6),
  border: `1px solid ${theme.palette.divider}`,
  ...miniApp(previewColors[mode === 'dark' ? 'dark' : 'light']),
  // System: the dark version laid over the light one, split on the diagonal.
  ...(mode === 'system' && {
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
      ...miniApp(darkPastel),
    },
  }),
}));

export const OptionLabel = styled('span')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.75),
  marginTop: theme.spacing(0.5),
  fontWeight: 800,
  '& svg': { fontSize: 18 },
}));

export const OptionHint = styled('span')(({ theme }) => ({
  fontSize: 12,
  color: theme.palette.text.secondary,
}));

/* ---------- Data ---------- */

export const DataRow = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

export const CountChips = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  flexGrow: 1,
}));

export const CountChip = styled('span', { shouldForwardProp: forward })<{
  tint: PastelColor;
}>(({ theme, tint }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: theme.spacing(0.5, 1.25),
  borderRadius: 999,
  fontSize: 13,
  fontWeight: 700,
  backgroundColor: theme.palette.pastel[tint],
  '& svg': { fontSize: 16 },
}));

export const ExportButton = styled(Button)(({ theme }) => ({
  borderRadius: 999,
  padding: theme.spacing(1.1, 2.5),
  flexShrink: 0,
  boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.35)}`,
  transition: 'transform .2s cubic-bezier(.2,.9,.3,1.4)',
  '&:hover': { transform: 'translateY(-2px) scale(1.03)' },
  '&:hover .MuiButton-startIcon': { animation: `${hop} .5s ease` },
  ...reducedMotion,
}));

export const Feedback = styled(Typography, { shouldForwardProp: forward })<{
  tone: 'ok' | 'down';
}>(({ theme, tone }) => ({
  marginTop: theme.spacing(1.5),
  display: 'inline-block',
  fontSize: 14,
  fontWeight: 700,
  padding: theme.spacing(0.5, 1.5),
  borderRadius: 999,
  backgroundColor:
    tone === 'ok'
      ? theme.palette.pastel.mintSoft
      : theme.palette.pastel.roseSoft,
  animation: `${popIn} .3s ease-out`,
  ...reducedMotion,
}));

/* ---------- About ---------- */

export const AboutRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(1.25, 0),
  '& + &': { borderTop: `1px dashed ${theme.palette.divider}` },
}));

export const AboutLabel = styled(Typography)({ flexGrow: 1, fontWeight: 700 });

export const SmallTile = styled(IconTile)({
  width: 32,
  height: 32,
  borderRadius: 10,
  '& svg': { fontSize: 18 },
});

export const Status = styled('span', { shouldForwardProp: forward })<{
  tone: 'ok' | 'down' | 'pending';
}>(({ theme, tone }) => {
  const dot = { ok: 'mint', down: 'rose', pending: 'lavender' } as const;
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 13,
    fontWeight: 700,
    padding: theme.spacing(0.25, 1.25),
    borderRadius: 999,
    backgroundColor: theme.palette.pastel[`${dot[tone]}Soft`],
    '&::before': {
      content: '""',
      width: 8,
      height: 8,
      borderRadius: '50%',
      backgroundColor: theme.palette.pastel[dot[tone]],
      // A live connection gently pulses.
      animation:
        tone === 'ok' ? `${twinkle} 1.6s ease-in-out infinite` : 'none',
    },
    ...reducedMotion,
  };
});

export const SignOff = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  fontSize: 13,
  color: theme.palette.text.secondary,
  animation: `${riseIn} .4s ease-out 450ms both`,
  ...reducedMotion,
}));

/* ---------- Accent swatches ---------- */

export const SubLabel = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(2.5, 0, 1.25),
  fontSize: 13,
  fontWeight: 700,
  color: theme.palette.text.secondary,
}));

export const Swatches = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1.5),
}));

/** Round colour button; the chosen one gets a ring and a tick. */
export const Swatch = styled('button', { shouldForwardProp: forward })<{
  tint: PastelColor;
  selected: boolean;
}>(({ theme, tint, selected }) => ({
  width: 40,
  height: 40,
  padding: 0,
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer',
  borderRadius: '50%',
  border: 'none',
  color: theme.palette.primary.contrastText,
  backgroundColor: theme.palette.pastel[tint],
  boxShadow: selected
    ? `0 0 0 3px ${theme.palette.background.paper}, 0 0 0 5px ${theme.palette.pastel[tint]}`
    : 'none',
  transition: 'transform .2s cubic-bezier(.2,.9,.3,1.4), box-shadow .2s',
  '&:hover': { transform: 'scale(1.12)' },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.text.primary}`,
    outlineOffset: 4,
  },
  '& svg': { fontSize: 20, animation: `${popIn} .3s ease-out` },
  ...reducedMotion,
}));

/* ---------- Switch rows ---------- */

export const ToggleRow = styled('label')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(1.25, 0),
  cursor: 'pointer',
  '& + &': { borderTop: `1px dashed ${theme.palette.divider}` },
}));

export const ToggleText = styled('span')({ flexGrow: 1, minWidth: 0 });

/** Chunky pastel switch to match the rest of the UI. */
export const PastelSwitch = styled(Switch)(({ theme }) => ({
  width: 52,
  height: 32,
  padding: 0,
  flexShrink: 0,
  '& .MuiSwitch-switchBase': {
    padding: 4,
    '&.Mui-checked': {
      transform: 'translateX(20px)',
      color: theme.palette.background.paper,
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: theme.palette.primary.main,
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      outline: `2px solid ${theme.palette.text.primary}`,
    },
  },
  '& .MuiSwitch-thumb': {
    width: 24,
    height: 24,
    boxShadow: `0 2px 6px ${alpha(theme.palette.pastel.ink, 0.25)}`,
    color: theme.palette.background.paper,
  },
  '& .MuiSwitch-track': {
    borderRadius: 16,
    opacity: 1,
    backgroundColor: theme.palette.divider,
    transition: 'background-color .2s',
  },
}));

export const ResetButton = styled(Button)(({ theme }) => ({
  borderRadius: 999,
  flexShrink: 0,
  color: theme.palette.text.primary,
  borderColor: theme.palette.divider,
  '&:hover': {
    backgroundColor: theme.palette.pastel.roseSoft,
    borderColor: theme.palette.pastel.rose,
  },
}));

export const FontGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(96px, 1fr))',
  gap: theme.spacing(1.25),
}));

/** One typeface or size choice; the sample is set in that face/size. */
export const FontOption = styled('button', {
  shouldForwardProp: (p) => p !== 'selected',
})<{ selected: boolean }>(({ theme, selected }) => ({
  display: 'grid',
  justifyItems: 'center',
  gap: 2,
  padding: theme.spacing(1.25, 1),
  cursor: 'pointer',
  font: 'inherit',
  color: theme.palette.text.primary,
  borderRadius: radius(theme, 0.875),
  border: `2px solid ${selected ? theme.palette.primary.main : theme.palette.divider}`,
  backgroundColor: selected
    ? alpha(theme.palette.primary.main, 0.12)
    : theme.palette.background.paper,
  transition: 'border-color .2s, background-color .2s, transform .2s',
  '&:hover': { transform: 'translateY(-2px)' },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
}));

export const FontSample = styled('span')({
  fontWeight: 700,
  lineHeight: 1.1,
});

export const FontName = styled('span')(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  color: theme.palette.text.secondary,
}));
