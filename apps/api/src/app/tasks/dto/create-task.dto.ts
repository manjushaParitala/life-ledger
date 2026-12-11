import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import {
  TASK_LISTS,
  TASK_PRIORITIES,
  TASK_TITLE_MAX,
  type TaskInput,
  type TaskList,
  type TaskPriority,
} from '@life-ledger/shared-types';

export class CreateTaskDto implements TaskInput {
  @ApiProperty({ maxLength: TASK_TITLE_MAX, example: 'Renew car insurance' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(TASK_TITLE_MAX)
  title!: string;

  @ApiProperty({ enum: TASK_PRIORITIES })
  @IsIn(TASK_PRIORITIES)
  priority!: TaskPriority;

  @ApiProperty({ enum: TASK_LISTS })
  @IsIn(TASK_LISTS)
  list!: TaskList;

  @ApiPropertyOptional({ type: String, format: 'date', nullable: true })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsDateString({ strict: true })
  dueOn?: string | null;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  done?: boolean;
}
