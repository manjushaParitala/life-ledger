import { Dialog, InputBase } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { radius } from '@life-ledger/ui';
import type { NoteColor } from '@life-ledger/shared-types';

const forward = (prop: string) => prop !== 'noteColor' && prop !== 'selected';

export const EditorDialog = styled(Dialog, { shouldForwardProp: forward })<{
  noteColor: NoteColor;
}>(({ theme, noteColor }) => ({
  '& .MuiDialog-paper': {
    width: '100%',
    maxWidth: 560,
    borderRadius: radius(theme, 1.5),
    backgroundColor: theme.palette.pastel[`${noteColor}Soft` as const],
    transition: 'background-color .3s ease',
  },
}));

export const Body = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
  padding: theme.spacing(3, 3, 1),
}));

export const TitleInput = styled(InputBase)({
  fontSize: 22,
  fontWeight: 800,
});

export const ContentInput = styled(InputBase)(({ theme }) => ({
  fontSize: 15.5,
  lineHeight: 1.6,
  alignItems: 'flex-start',
  color: theme.palette.text.primary,
}));

export const OptionsRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
  marginTop: theme.spacing(1),
}));

export const Swatches = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(1),
}));

export const Swatch = styled('button', { shouldForwardProp: forward })<{
  noteColor: NoteColor;
  selected: boolean;
}>(({ theme, noteColor, selected }) => ({
  width: 28,
  height: 28,
  borderRadius: '50%',
  cursor: 'pointer',
  backgroundColor: theme.palette.pastel[noteColor],
  border: `3px solid ${selected ? theme.palette.pastel.ink : theme.palette.background.paper}`,
  transform: selected ? 'scale(1.15)' : 'scale(1)',
  transition: 'transform .2s cubic-bezier(.2,.9,.3,1.4), border-color .2s',
  '&:hover': { transform: 'scale(1.2)' },
  '&:focus-visible': {
    outline: `2px solid ${alpha(theme.palette.pastel.ink, 0.5)}`,
    outlineOffset: 2,
  },
}));

export const Footer = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: theme.spacing(1),
  padding: theme.spacing(1.5, 3, 3),
}));

export const ErrorText = styled('span')(({ theme }) => ({
  marginRight: 'auto',
  alignSelf: 'center',
  fontSize: 14,
  fontWeight: 700,
  color: theme.palette.pastel.ink,
  backgroundColor: theme.palette.pastel.roseSoft,
  padding: theme.spacing(0.5, 1.5),
  borderRadius: 999,
}));

export const StickerLabel = styled('span')(({ theme }) => ({
  fontSize: 13,
  fontWeight: 700,
  color: theme.palette.text.secondary,
  marginTop: theme.spacing(0.5),
}));

export const StickerRow = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(0.75),
}));

export const StickerOption = styled('button', {
  shouldForwardProp: (p) => p !== 'selected',
})<{ selected: boolean }>(({ theme, selected }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  minWidth: 42,
  height: 42,
  padding: theme.spacing(0, 0.75),
  justifyContent: 'center',
  cursor: 'pointer',
  font: 'inherit',
  fontSize: 12,
  fontWeight: 700,
  color: theme.palette.pastel.ink,
  borderRadius: 12,
  backgroundColor: selected ? theme.palette.background.paper : 'transparent',
  border: `2px solid ${selected ? theme.palette.pastel.ink : 'transparent'}`,
  transform: selected ? 'scale(1.08)' : 'scale(1)',
  transition:
    'transform .2s cubic-bezier(.2,.9,.3,1.4), background-color .2s, border-color .2s',
  '&:hover': {
    backgroundColor: theme.palette.background.paper,
    transform: 'scale(1.12)',
  },
  '&:focus-visible': {
    outline: `2px solid ${alpha(theme.palette.pastel.ink, 0.5)}`,
    outlineOffset: 2,
  },
}));
