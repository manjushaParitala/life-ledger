import { Button, Dialog, Typography, Zoom } from '@mui/material';
import { styled } from '@mui/material/styles';
import { radius } from '@life-ledger/ui';

const Root = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    width: '100%',
    maxWidth: 380,
    padding: theme.spacing(2.5),
    borderRadius: radius(theme, 1.5),
  },
}));

const Title = styled(Typography)({ fontSize: 18, fontWeight: 800 });

const Message = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.75),
  color: theme.palette.text.secondary,
}));

const Actions = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: theme.spacing(1),
  marginTop: theme.spacing(2.5),
  '& .MuiButton-root': { borderRadius: 999, padding: theme.spacing(0.75, 2) },
}));

const DangerButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.pastel.rose,
  color: theme.palette.error.contrastText,
  '&:hover': {
    backgroundColor: theme.palette.pastel.rose,
    filter: 'brightness(.95)',
  },
}));

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message?: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Small "Are you sure?" dialog; the confirm button is styled as destructive. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: Readonly<ConfirmDialogProps>) {
  return (
    <Root
      open={open}
      onClose={onCancel}
      slots={{ transition: Zoom }}
      aria-labelledby="confirm-dialog-title"
    >
      <Title id="confirm-dialog-title">{title}</Title>
      {message && <Message>{message}</Message>}
      <Actions>
        <Button color="inherit" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <DangerButton variant="contained" autoFocus onClick={onConfirm}>
          {confirmLabel}
        </DangerButton>
      </Actions>
    </Root>
  );
}

export default ConfirmDialog;
