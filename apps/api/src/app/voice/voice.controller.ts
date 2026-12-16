import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { VoiceDraft } from '@life-ledger/shared-types';
import { ParseVoiceDto } from './dto/parse-voice.dto';
import { VoiceService } from './voice.service';

@ApiTags('voice')
@Controller('voice')
export class VoiceController {
  constructor(private readonly voice: VoiceService) {}

  /** Understand a spoken command; returns a draft to confirm, saves nothing. */
  @Post('parse')
  @HttpCode(200)
  parse(@Body() dto: ParseVoiceDto): Promise<VoiceDraft> {
    return this.voice.parse(dto);
  }
}
