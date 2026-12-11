import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, IsNull, Not, Repository } from 'typeorm';
import type { NoteColor, NoteSticker } from '@life-ledger/shared-types';
import { pickColor, pickSticker, STICKER_REPEAT_GAP } from './sticker-picker';
import { NoteEntity } from './note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

/** Escape LIKE wildcards so a search for "50%" matches literally. */
const likePattern = (s: string) => `%${s.replace(/[\\%_]/g, '\\$&')}%`;

const toDate = (iso?: string | null) => (iso ? new Date(iso) : null);

@Injectable()
export class NotesService implements OnApplicationBootstrap {
  private readonly logger = new Logger(NotesService.name);

  constructor(
    @InjectRepository(NoteEntity)
    private readonly notes: Repository<NoteEntity>,
  ) {}

  findAll(search?: string): Promise<NoteEntity[]> {
    const where = search
      ? [
          { title: ILike(likePattern(search)) },
          { content: ILike(likePattern(search)) },
        ]
      : undefined;
    return this.notes.find({
      where,
      order: { pinned: 'DESC', updatedAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<NoteEntity> {
    const note = await this.notes.findOneBy({ id });
    if (!note) throw new NotFoundException(`Note ${id} not found`);
    return note;
  }

  async create(dto: CreateNoteDto): Promise<NoteEntity> {
    this.assertNotEmpty(dto.title, dto.content);
    const recent = await this.recentLooks();
    const sticker = dto.sticker ?? pickSticker(recent.map((r) => r.sticker));
    const color = dto.color ?? pickColor(recent.map((r) => r.color));
    return this.notes.save(
      this.notes.create({
        ...dto,
        color,
        sticker,
        reminderAt: toDate(dto.reminderAt),
      }),
    );
  }

  async update(id: string, dto: UpdateNoteDto): Promise<NoteEntity> {
    const note = await this.findOne(id);
    const { reminderAt, ...rest } = dto;
    Object.assign(note, rest);
    // null means "surprise me": draw a fresh random sticker.
    if (rest.sticker === null)
      note.sticker = pickSticker(
        (await this.recentLooks(id)).map((r) => r.sticker),
      );
    if (reminderAt !== undefined) note.reminderAt = toDate(reminderAt);
    this.assertNotEmpty(note.title, note.content);
    return this.notes.save(note);
  }

  async remove(id: string): Promise<void> {
    const { affected } = await this.notes.delete({ id });
    if (!affected) throw new NotFoundException(`Note ${id} not found`);
  }

  /** Give older notes without a sticker one, oldest first, with the same no-repeat rule. */
  async onApplicationBootstrap() {
    const missing = await this.notes.find({
      where: { sticker: IsNull() },
      order: { createdAt: 'ASC' },
    });
    if (!missing.length) return;
    const recent: NoteSticker[] = (
      await this.notes.find({
        where: { sticker: Not(IsNull()) },
        order: { createdAt: 'DESC' },
        take: STICKER_REPEAT_GAP,
      })
    ).map((n) => n.sticker as NoteSticker);
    for (const note of missing) {
      note.sticker = pickSticker(recent);
      recent.unshift(note.sticker);
    }
    await this.notes.save(missing);
    this.logger.log(`Assigned stickers to ${missing.length} note(s)`);
  }

  /** Colour and sticker of the most recently created notes (newest first). */
  private async recentLooks(
    excludeId?: string,
  ): Promise<{ color: NoteColor; sticker: NoteSticker | null }[]> {
    return this.notes.find({
      select: { id: true, color: true, sticker: true },
      where: excludeId ? { id: Not(excludeId) } : {},
      order: { createdAt: 'DESC' },
      take: STICKER_REPEAT_GAP,
    });
  }

  private assertNotEmpty(title: string, content: string) {
    if (!title.trim() && !content.trim()) {
      throw new BadRequestException('A note needs a title or some content');
    }
  }
}
