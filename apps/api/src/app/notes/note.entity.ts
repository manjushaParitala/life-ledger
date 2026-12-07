import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  NOTE_COLORS,
  NOTE_STICKERS,
  NOTE_TITLE_MAX,
  type NoteColor,
  type NoteSticker,
} from '@life-ledger/shared-types';

@Entity('notes')
@Index(['pinned', 'updatedAt'])
export class NoteEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: NOTE_TITLE_MAX, default: '' })
  title!: string;

  @Column({ type: 'text', default: '' })
  content!: string;

  @Column({ type: 'enum', enum: NOTE_COLORS, default: 'lavender' })
  color!: NoteColor;

  @Column({ type: 'boolean', default: false })
  pinned!: boolean;

  @Column({ type: 'enum', enum: NOTE_STICKERS, nullable: true })
  sticker!: NoteSticker | null;

  @Column({ type: 'timestamptz', nullable: true })
  reminderAt!: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
