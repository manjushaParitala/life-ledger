import { Dialog, Fab, IconButton } from '@mui/material';
import { alpha, keyframes, styled } from '@mui/material/styles';
import { reducedMotion } from '@life-ledger/ui';

const ripple = keyframes`
  from { transform: scale(1);   opacity: .55; }
  to   { transform: scale(2.1); opacity: 0; }
`;
const bar = keyframes`
  0%, 100% { transform: scaleY(.3); }
  50%      { transform: scaleY(1); }
`;

/** Mic button, on every page; starts bottom-right and can be dragged anywhere. */
export const VoiceFab = styled(Fab, {
  shouldForwardProp: (p) => p !== 'dragging',
})<{ dragging: boolean }>(({ theme, dragging }) => ({
  position: 'fixed',
  right: theme.spacing(3),
  bottom: theme.spacing(3),
  // Above the app bar, below dialogs.
  zIndex: theme.zIndex.appBar + 1,
  touchAction: 'none',
  cursor: dragging ? 'grabbing' : 'grab',
  boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, dragging ? 0.6 : 0.45)}`,
  transform: dragging ? 'scale(1.12)' : 'none',
  // Glide when snapping to a side; follow the pointer exactly while dragging.
  transition: dragging
    ? 'transform .15s ease, box-shadow .15s'
    : 'left .35s cubic-bezier(.2,.9,.3,1.2), top .35s cubic-bezier(.2,.9,.3,1.2), transform .2s cubic-bezier(.2,.9,.3,1.4), box-shadow .2s',
  '&:hover': { transform: dragging ? 'scale(1.12)' : 'scale(1.08)' },
  ...reducedMotion,
}));

export const Panel = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    width: '100%',
    maxWidth: 520,
    borderRadius: 24,
    padding: theme.spacing(3),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
}));

export const Head = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

/** Big mic in the middle; rings ripple out while listening. */
export const MicWrap = styled('div')({
  position: 'relative',
  alignSelf: 'center',
  width: 84,
  height: 84,
  display: 'grid',
  placeItems: 'center',
});

export const Ring = styled('span', {
  shouldForwardProp: (p) => p !== 'delayS',
})<{ delayS: number }>(({ theme, delayS }) => ({
  position: 'absolute',
  inset: 0,
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.main,
  animation: `${ripple} 1.8s ease-out ${delayS}s infinite`,
  ...reducedMotion,
}));

export const MicButton = styled(IconButton, {
  shouldForwardProp: (p) => p !== 'live',
})<{ live: boolean }>(({ theme, live }) => ({
  position: 'relative',
  width: 84,
  height: 84,
  color: live ? theme.palette.primary.contrastText : theme.palette.text.primary,
  backgroundColor: live
    ? theme.palette.primary.main
    : theme.palette.primary.light,
  '&:hover': {
    backgroundColor: live
      ? theme.palette.primary.dark
      : alpha(theme.palette.primary.main, 0.25),
  },
  '& svg': { fontSize: 38 },
}));

/** Little equaliser bars beside the hint while listening. */
export const Bars = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 3,
  height: 14,
  marginRight: theme.spacing(1),
  verticalAlign: 'middle',
  '& i': {
    width: 3,
    height: '100%',
    borderRadius: 2,
    backgroundColor: theme.palette.primary.main,
    animation: `${bar} .9s ease-in-out infinite`,
    ...reducedMotion,
  },
  '& i:nth-of-type(2)': { animationDelay: '.15s' },
  '& i:nth-of-type(3)': { animationDelay: '.3s' },
  '& i:nth-of-type(4)': { animationDelay: '.45s' },
}));

export const Hint = styled('p')(({ theme }) => ({
  margin: 0,
  textAlign: 'center',
  fontSize: 14,
  color: theme.palette.text.secondary,
}));

export const Interim = styled('span')(({ theme }) => ({
  color: theme.palette.text.disabled,
  fontStyle: 'italic',
}));

export const Examples = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));

export const Example = styled('button')(({ theme }) => ({
  border: `1px dashed ${theme.palette.divider}`,
  background: 'none',
  borderRadius: 999,
  padding: theme.spacing(0.5, 1.25),
  fontSize: 12,
  color: theme.palette.text.secondary,
  cursor: 'pointer',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    color: theme.palette.text.primary,
  },
}));

export const ErrorText = styled('p')(({ theme }) => ({
  margin: 0,
  fontSize: 13,
  fontWeight: 600,
  color: theme.palette.error.main,
}));

export const Actions = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: theme.spacing(1),
}));
