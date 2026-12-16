import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsISO8601,
  IsNotEmpty,
  IsString,
  IsTimeZone,
  MaxLength,
} from 'class-validator';
import {
  VOICE_TEXT_MAX,
  type VoiceParseRequest,
} from '@life-ledger/shared-types';

export class ParseVoiceDto implements VoiceParseRequest {
  @ApiProperty({
    example:
      'Add a note titled Trip ideas, description is Goa in March, remind me on 20th Dec 2026 6PM',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(VOICE_TEXT_MAX)
  text!: string;

  @ApiProperty({ example: '2026-12-14T10:30:00+05:30' })
  @IsISO8601({ strict: true })
  now!: string;

  @ApiProperty({ example: 'Asia/Kolkata' })
  @IsTimeZone()
  timeZone!: string;
}
