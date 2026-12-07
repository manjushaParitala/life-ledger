import {
  Button,
  Dialog,
  IconButton,
  InputBase,
  Typography,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { radius } from '@life-ledger/ui';
import type { NoteColor } from '@life-ledger/shared-types';

const forward = (prop: string) => !['noteColor', 'selected'].includes(prop);

/** Ruled lines are this far apart; content line-height matches so text sits on them. */
const LINE_PX = 28;

export const EditorDialog = styled(Dialog, { shouldForwardProp: forward })<{
  noteColor: NoteColor;
}>(({ theme, noteColor }) => ({
  '& .MuiDialog-paper': {
    width: '100%',
    maxWidth: 560,
    padding: theme.spacing(2.5),
    borderRadius: radius(theme, 1.75),
    backgroundColor: theme.palette.pastel[`${noteColor}Soft` as const],
    transition: 'background-color .3s ease',
  },
}));

export const Header = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1.5),
}));

export const HeaderTitle = styled(Typography)({
  flexGrow: 1,
  fontSize: 18,
  fontWeight: 800,
});

export const CloseButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary,
  '&:hover': { backgroundColor: alpha(theme.palette.background.paper, 0.7) },
}));

/** The white "page" the note is written on, with ruled lines in the note colour. */
export const Sheet = styled('div', { shouldForwardProp: forward })<{
  noteColor: NoteColor;
}>(({ theme, noteColor }) => ({
  padding: theme.spacing(2, 2.5, 1.5),
  borderRadius: radius(theme),
  backgroundColor: theme.palette.background.paper,
  boxShadow: `0 4px 14px ${alpha(theme.palette.pastel[noteColor], 0.18)}`,
}));

export const TitleInput = styled(InputBase)(({ theme }) => ({
  width: '100%',
  fontSize: 22,
  fontWeight: 800,
  '& input::placeholder': { color: theme.palette.text.secondary, opacity: 0.6 },
}));

export const ContentInput = styled(InputBase, { shouldForwardProp: forward })<{
  noteColor: NoteColor;
}>(({ theme, noteColor }) => ({
  width: '100%',
  marginTop: theme.spacing(1),
  fontSize: 15.5,
  lineHeight: `${LINE_PX}px`,
  padding: 0,
  color: theme.palette.text.primary,
  backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${LINE_PX - 1}px, ${alpha(
    theme.palette.pastel[noteColor],
    0.35,
  )} ${LINE_PX - 1}px, ${alpha(theme.palette.pastel[noteColor], 0.35)} ${LINE_PX}px)`,
  backgroundAttachment: 'local',
  '& textarea': { lineHeight: `${LINE_PX}px`, padding: 0 },
  '& textarea::placeholder': {
    color: theme.palette.text.secondary,
    opacity: 0.6,
  },
}));

export const Toolbar = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
}));

export const Swatches = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(0.75),
}));

export const Swatch = styled('button', { shouldForwardProp: forward })<{
  noteColor: NoteColor;
  selected: boolean;
}>(({ theme, noteColor, selected }) => ({
  width: 26,
  height: 26,
  padding: 0,
  borderRadius: '50%',
  cursor: 'pointer',
  backgroundColor: theme.palette.pastel[noteColor],
  border: `3px solid ${theme.palette.background.paper}`,
  boxShadow: selected ? `0 0 0 2px ${theme.palette.pastel.ink}` : 'none',
  transform: selected ? 'scale(1.1)' : 'scale(1)',
  transition: 'transform .2s cubic-bezier(.2,.9,.3,1.4), box-shadow .2s',
  '&:hover': { transform: 'scale(1.18)' },
  '&:focus-visible': {
    outline: `2px solid ${alpha(theme.palette.pastel.ink, 0.5)}`,
    outlineOffset: 2,
  },
}));

export const Divider = styled('span')(({ theme }) => ({
  width: 1,
  height: 24,
  margin: theme.spacing(0, 0.5),
  backgroundColor: alpha(theme.palette.pastel.ink, 0.15),
}));

export const Footer = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: theme.spacing(1),
  marginTop: theme.spacing(2.5),
}));

export const CancelButton = styled(Button)(({ theme }) => ({
  color: theme.palette.text.secondary,
  borderRadius: 999,
  padding: theme.spacing(1, 2),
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
  marginRight: 'auto',
  fontSize: 14,
  fontWeight: 700,
  color: theme.palette.pastel.ink,
  backgroundColor: theme.palette.pastel.roseSoft,
  padding: theme.spacing(0.5, 1.5),
  borderRadius: 999,
}));
