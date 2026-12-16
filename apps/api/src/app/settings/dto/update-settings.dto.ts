import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import {
  ACCENT_COLORS,
  ALERT_KEY_MAX,
  DISPLAY_NAME_MAX,
  FONT_SIZES,
  FONT_STYLES,
  SEEN_ALERTS_MAX,
  THEME_MODES,
  type AccentColor,
  type FontSize,
  type FontStyle,
  type ScreenPoint,
  type ThemeMode,
  type UserSettings,
} from '@life-ledger/shared-types';

class ScreenPointDto implements ScreenPoint {
  @IsInt()
  @Min(0)
  x!: number;

  @IsInt()
  @Min(0)
  y!: number;
}

/** Send only the fields that changed. */
export class UpdateSettingsDto implements Partial<UserSettings> {
  @ApiPropertyOptional({ enum: THEME_MODES })
  @IsOptional()
  @IsIn(THEME_MODES)
  themeMode?: ThemeMode;

  @ApiPropertyOptional({ enum: ACCENT_COLORS })
  @IsOptional()
  @IsIn(ACCENT_COLORS)
  accent?: AccentColor;

  @ApiPropertyOptional({ maxLength: DISPLAY_NAME_MAX })
  @IsOptional()
  @IsString()
  @MaxLength(DISPLAY_NAME_MAX)
  displayName?: string;

  @ApiPropertyOptional({ enum: FONT_STYLES })
  @IsOptional()
  @IsIn(FONT_STYLES)
  fontStyle?: FontStyle;

  @ApiPropertyOptional({ enum: FONT_SIZES })
  @IsOptional()
  @IsIn(FONT_SIZES)
  fontSize?: FontSize;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  celebrations?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  reduceMotion?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  confirmDelete?: boolean;

  @ApiPropertyOptional({ type: [String], maxItems: SEEN_ALERTS_MAX })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(SEEN_ALERTS_MAX)
  @IsString({ each: true })
  @MaxLength(ALERT_KEY_MAX, { each: true })
  seenAlerts?: string[];

  @ApiPropertyOptional({
    nullable: true,
    description: 'null puts the voice button back in its corner',
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @ValidateNested()
  @Type(() => ScreenPointDto)
  voiceFab?: ScreenPoint | null;
}
