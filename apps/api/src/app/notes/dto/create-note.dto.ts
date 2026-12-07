import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsIn,
  IsISO8601,
  IsOptional,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import {
  NOTE_COLORS,
  NOTE_CONTENT_MAX,
  NOTE_STICKERS,
  NOTE_TITLE_MAX,
  type NoteColor,
  type NoteInput,
  type NoteSticker,
} from '@life-ledger/shared-types';

export class CreateNoteDto implements NoteInput {
  @ApiProperty({ maxLength: NOTE_TITLE_MAX, example: 'Car insurance agent' })
  @IsString()
  @MaxLength(NOTE_TITLE_MAX)
  title!: string;

  @ApiProperty({
    maxLength: NOTE_CONTENT_MAX,
    example: 'Ramesh handles renewals.',
  })
  @IsString()
  @MaxLength(NOTE_CONTENT_MAX)
  content!: string;

  @ApiPropertyOptional({
    enum: NOTE_COLORS,
    description: 'Omitted = random pick',
  })
  @IsOptional()
  @IsIn(NOTE_COLORS)
  color?: NoteColor;

  @ApiProperty({ example: false })
  @IsBoolean()
  pinned!: boolean;

  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsISO8601({ strict: true })
  reminderAt?: string | null;

  @ApiPropertyOptional({
    enum: NOTE_STICKERS,
    nullable: true,
    description: 'null or omitted = random pick',
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsIn(NOTE_STICKERS)
  sticker?: NoteSticker | null;
}
