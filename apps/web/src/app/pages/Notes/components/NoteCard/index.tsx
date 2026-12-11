import { useState } from 'react';
import { Tooltip } from '@mui/material';
import PushPinRounded from '@mui/icons-material/PushPinRounded';
import PushPinOutlined from '@mui/icons-material/PushPinOutlined';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import NotificationsActiveRounded from '@mui/icons-material/NotificationsActiveRounded';
import { format, formatDistanceToNowStrict } from 'date-fns';
import type { Note } from '@life-ledger/shared-types';
import { getDueInfo } from '@life-ledger/shared-utils';
import { Sticker, type StickerKind } from '@life-ledger/ui';
import { NOTES_TEXT } from '../../../../constants';
import {
  ActionArea,
  ActionButton,
  Actions,
  CardRoot,
  Content,
  Footer,
  ReminderBadge,
  Sparkle,
  StickerSpot,
  Tape,
  Title,
} from './styles';

export const NOTE_EXIT_MS = 250;

/** Stable small tilt per note (-1.5deg..1.5deg) so the board looks hand-placed. */
const hashId = (id: string) => {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(hash);
};
const tiltFor = (id: string) => ((hashId(id) % 31) - 15) / 10;
/** Shown only while the server is still choosing a sticker. */
const FALLBACK_STICKER: StickerKind = 'buddy';

const isRinging = (reminderAt: string | null) => {
  if (!reminderAt) return false;
  const { status } = getDueInfo(new Date(reminderAt));
  return status === 'today' || status === 'soon';
};

export interface NoteCardProps {
  note: Note;
  index: number;
  onOpen: (note: Note) => void;
  onTogglePin: (id: string) => void;
  onDelete: (id: string) => void;
  /** Asked before deleting; resolve false to keep the note. */
  confirmDelete?: (note: Note) => Promise<boolean>;
  /** True right after creation, to play the "ta-da" animation. */
  fresh?: boolean;
}

export function NoteCard({
  note,
  index,
  onOpen,
  onTogglePin,
  onDelete,
  confirmDelete,
  fresh = false,
}: Readonly<NoteCardProps>) {
  const [leaving, setLeaving] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const handleDelete = async () => {
    if (confirmDelete && !(await confirmDelete(note))) return;
    setLeaving(true);
    window.setTimeout(() => onDelete(note.id), NOTE_EXIT_MS);
  };

  const handlePin = () => {
    setBouncing(true);
    onTogglePin(note.id);
  };

  return (
    <CardRoot
      noteColor={note.color}
      tilt={tiltFor(note.id)}
      delayMs={Math.min(index, 8) * 60}
      leaving={leaving}
      fresh={fresh}
    >
      {fresh && (
        <>
          <Sparkle spot="topLeft" delayMs={350} />
          <Sparkle spot="topRight" delayMs={500} />
          <Sparkle spot="bottomRight" delayMs={650} />
        </>
      )}
      {note.pinned && <Tape noteColor={note.color} />}
      <Actions className="note-actions">
        <Tooltip title={note.pinned ? NOTES_TEXT.unpin : NOTES_TEXT.pin}>
          <ActionButton
            size="small"
            aria-label={note.pinned ? NOTES_TEXT.unpin : NOTES_TEXT.pin}
            bouncing={bouncing}
            onClick={handlePin}
            onAnimationEnd={() => setBouncing(false)}
          >
            {note.pinned ? (
              <PushPinRounded fontSize="small" />
            ) : (
              <PushPinOutlined fontSize="small" />
            )}
          </ActionButton>
        </Tooltip>
        <Tooltip title={NOTES_TEXT.delete}>
          <ActionButton
            size="small"
            aria-label={NOTES_TEXT.delete}
            onClick={handleDelete}
          >
            <DeleteOutlineRounded fontSize="small" />
          </ActionButton>
        </Tooltip>
      </Actions>

      <ActionArea onClick={() => onOpen(note)}>
        <Title>{note.title || NOTES_TEXT.untitled}</Title>
        {note.content && <Content>{note.content}</Content>}
        <Footer>
          {note.reminderAt && (
            <ReminderBadge ringing={isRinging(note.reminderAt)}>
              <NotificationsActiveRounded />
              {format(new Date(note.reminderAt), 'dd MMM, h:mm a')}
            </ReminderBadge>
          )}
          <span>
            {formatDistanceToNowStrict(new Date(note.updatedAt), {
              addSuffix: true,
            })}
          </span>
        </Footer>
      </ActionArea>

      <StickerSpot className="note-sticker">
        <Sticker
          kind={note.sticker ?? FALLBACK_STICKER}
          color={note.color}
          delayS={(hashId(note.id) % 10) / 10}
        />
      </StickerSpot>
    </CardRoot>
  );
}

export default NoteCard;
