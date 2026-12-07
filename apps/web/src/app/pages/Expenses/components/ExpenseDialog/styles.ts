import {
  Button,
  Dialog,
  IconButton,
  InputBase,
  Typography,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import {
  popIn,
  radius,
  reducedMotion,
  type PastelColor,
} from '@life-ledger/ui';

const forward = (p: string) => !['tint', 'selected', 'color'].includes(p);

export const ExpenseDialogRoot = styled(Dialog, {
  shouldForwardProp: forward,
})<{ tint: PastelColor }>(({ theme, tint }) => ({
  '& .MuiDialog-paper': {
    width: '100%',
    maxWidth: 560,
    padding: theme.spacing(2.5),
    borderRadius: radius(theme, 1.75),
    backgroundColor: theme.palette.pastel[tint],
    transition: 'background-color .3s ease',
  },
}));

export const Header = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.25),
  marginBottom: theme.spacing(1.5),
}));

export const HeaderIcon = styled('span')(({ theme }) => ({
  display: 'flex',
  padding: theme.spacing(0.75),
  borderRadius: 12,
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.pastel.ink,
  animation: `${popIn} .35s ease-out`,
  ...reducedMotion,
}));

export const HeaderTitle = styled(Typography)({
  flexGrow: 1,
  fontSize: 18,
  fontWeight: 800,
});

export const CloseButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

export const AmountRow = styled('label')(({ theme }) => ({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(1, 0, 2),
  color: theme.palette.pastel.ink,
}));

export const Rupee = styled('span')({
  fontSize: 34,
  fontWeight: 800,
  opacity: 0.6,
});

export const AmountInput = styled(InputBase)(({ theme }) => ({
  width: '6.5ch',
  fontSize: 44,
  fontWeight: 800,
  '& input': { textAlign: 'center', padding: 0 },
  '& input::placeholder': {
    color: theme.palette.text.secondary,
    opacity: 0.45,
  },
}));

export const Sheet = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5, 2),
  borderRadius: radius(theme),
  backgroundColor: theme.palette.background.paper,
}));

export const TitleInput = styled(InputBase)({
  width: '100%',
  fontSize: 18,
  fontWeight: 700,
});

export const NoteInput = styled(InputBase)(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(0.5),
  fontSize: 14,
  color: theme.palette.text.secondary,
}));

export const Label = styled('span')(({ theme }) => ({
  display: 'block',
  margin: theme.spacing(2, 0, 1),
  fontSize: 13,
  fontWeight: 700,
  color: theme.palette.text.secondary,
}));

export const CategoryGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(1),
  gridTemplateColumns: 'repeat(4, 1fr)',
}));

export const CategoryTile = styled('button', { shouldForwardProp: forward })<{
  selected: boolean;
  color: PastelColor;
}>(({ theme, selected, color }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 4,
  padding: theme.spacing(1, 0.5),
  cursor: 'pointer',
  font: 'inherit',
  fontSize: 12,
  fontWeight: 700,
  color: theme.palette.pastel.ink,
  borderRadius: 14,
  border: 'none',
  backgroundColor: selected
    ? theme.palette.background.paper
    : alpha(theme.palette.background.paper, 0.5),
  boxShadow: selected ? `inset 0 0 0 2px ${theme.palette.pastel.ink}` : 'none',
  transform: selected ? 'scale(1.04)' : 'scale(1)',
  transition:
    'transform .2s cubic-bezier(.2,.9,.3,1.4), background-color .2s, box-shadow .2s',
  '& svg': {
    padding: 6,
    fontSize: 32,
    borderRadius: 10,
    backgroundColor: theme.palette.pastel[color],
  },
  '&:hover': { backgroundColor: theme.palette.background.paper },
  '&:focus-visible': {
    outline: `2px solid ${alpha(theme.palette.pastel.ink, 0.5)}`,
    outlineOffset: 2,
  },
}));

export const Toolbar = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

export const Footer = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: theme.spacing(1),
  marginTop: theme.spacing(2.5),
}));

export const DeleteButton = styled(Button)(({ theme }) => ({
  marginRight: 'auto',
  borderRadius: 999,
  color: theme.palette.pastel.ink,
  '&:hover': { backgroundColor: theme.palette.pastel.roseSoft },
}));

export const CancelButton = styled(Button)(({ theme }) => ({
  borderRadius: 999,
  padding: theme.spacing(1, 2),
  color: theme.palette.text.secondary,
}));

export const SaveButton = styled(Button)(({ theme }) => ({
  borderRadius: 999,
  padding: theme.spacing(1, 3),
  '&.Mui-disabled': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    opacity: 0.45,
  },
}));

export const ErrorText = styled('span')(({ theme }) => ({
  fontSize: 14,
  fontWeight: 700,
  padding: theme.spacing(0.5, 1.5),
  borderRadius: 999,
  backgroundColor: theme.palette.pastel.roseSoft,
}));
