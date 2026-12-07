import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import {
  EXPENSE_AMOUNT_MAX,
  EXPENSE_CATEGORIES,
  EXPENSE_NOTE_MAX,
  EXPENSE_TITLE_MAX,
  PAYMENT_METHODS,
  type ExpenseCategory,
  type ExpenseInput,
  type PaymentMethod,
} from '@life-ledger/shared-types';

export class CreateExpenseDto implements ExpenseInput {
  @ApiProperty({
    example: 'Swiggy: biryani night',
    maxLength: EXPENSE_TITLE_MAX,
  })
  @IsString()
  @MinLength(1)
  @MaxLength(EXPENSE_TITLE_MAX)
  title!: string;

  @ApiProperty({ example: 640, minimum: 0.01, maximum: EXPENSE_AMOUNT_MAX })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(EXPENSE_AMOUNT_MAX)
  amount!: number;

  @ApiProperty({ enum: EXPENSE_CATEGORIES, example: 'food' })
  @IsIn(EXPENSE_CATEGORIES)
  category!: ExpenseCategory;

  @ApiProperty({ enum: PAYMENT_METHODS, example: 'UPI' })
  @IsIn(PAYMENT_METHODS)
  method!: PaymentMethod;

  @ApiProperty({ example: '2026-11-25', description: 'YYYY-MM-DD' })
  @IsDateString({ strict: true })
  spentOn!: string;

  @ApiPropertyOptional({ maxLength: EXPENSE_NOTE_MAX })
  @IsOptional()
  @IsString()
  @MaxLength(EXPENSE_NOTE_MAX)
  note?: string;
}
