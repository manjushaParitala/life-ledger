import { useNavigate } from 'react-router-dom';
import { ButtonBase } from '@mui/material';
import { styled } from '@mui/material/styles';
import StickyNote2Rounded from '@mui/icons-material/StickyNote2Rounded';
import PushPinRounded from '@mui/icons-material/PushPinRounded';
import { formatDistanceToNowStrict, parseISO } from 'date-fns';
import { EmptyState, reducedMotion } from '@life-ledger/ui';
import type { NoteColor } from '@life-ledger/shared-types';
import { DASHBOARD_PAGE_TEXT } from '../../../constants';
import { ROUTES } from '../../../constants/navigation';
import { useNotes } from '../../../hooks/useNotes';
import { staggered } from '../styles';
import { Panel } from './Panel';

/** Pinned first, then most recent (the API's order). */
const SHOWN = 4;

const Grid = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(1.25),
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
}));
const Mini = styled(ButtonBase, {
  shouldForwardProp: (p) => p !== 'noteColor',
})<{ noteColor: NoteColor }>(({ theme, noteColor }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  textAlign: 'left',
  gap: 4,
  minHeight: 96,
  padding: theme.spacing(1.5),
  borderRadius: 14,
  backgroundColor: theme.palette.pastel[`${noteColor}Soft` as const],
  borderTop: `4px solid ${theme.palette.pastel[noteColor]}`,
  transition: 'transform .2s cubic-bezier(.2,.9,.3,1.4), box-shadow .2s',
  '&:hover': {
    transform: 'translateY(-3px) rotate(-.6deg)',
    boxShadow: theme.shadows[3],
  },
  ...reducedMotion,
}));
const Title = styled('span')({
  fontSize: 14,
  fontWeight: 700,
  paddingRight: 18,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
const Snippet = styled('span')(({ theme }) => ({
  fontSize: 12,
  color: theme.palette.text.secondary,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  flexGrow: 1,
}));
const Ago = styled('span')(({ theme }) => ({
  fontSize: 11,
  color: theme.palette.text.secondary,
}));
const Pin = styled(PushPinRounded)({
  position: 'absolute',
  top: 10,
  right: 10,
  fontSize: 15,
  transform: 'rotate(30deg)',
});

/** The few notes that matter right now. */
export function NotesPanel({ index }: Readonly<{ index: number }>) {
  const navigate = useNavigate();
  const { notes, isLoading } = useNotes();
  const T = DASHBOARD_PAGE_TEXT.notes;
  const shown = notes.slice(0, SHOWN);

  return (
    <Panel
      title={T.title}
      icon={<StickyNote2Rounded />}
      tint="lavenderSoft"
      to={ROUTES.notes}
      index={index}
    >
      {shown.length === 0 && !isLoading ? (
        <EmptyState title={T.emptyTitle} message={T.emptyMessage} />
      ) : (
        <Grid>
          {shown.map((n, i) => (
            <Mini
              key={n.id}
              noteColor={n.color}
              sx={staggered(i)}
              onClick={() => navigate(ROUTES.notes)}
            >
              {n.pinned && <Pin aria-label={T.pinned} />}
              <Title>{n.title || T.untitled}</Title>
              <Snippet>{n.content}</Snippet>
              <Ago>
                {formatDistanceToNowStrict(parseISO(n.updatedAt), {
                  addSuffix: true,
                })}
              </Ago>
            </Mini>
          ))}
        </Grid>
      )}
    </Panel>
  );
}
