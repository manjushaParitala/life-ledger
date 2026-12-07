import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, Max, Min } from 'class-validator';
import { BUDGET_AMOUNT_MAX, type BudgetInput } from '@life-ledger/shared-types';

export class SetBudgetDto implements BudgetInput {
  @ApiProperty({ example: 45000, minimum: 1, maximum: BUDGET_AMOUNT_MAX })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(1)
  @Max(BUDGET_AMOUNT_MAX)
  amount!: number;

  @ApiPropertyOptional({
    description: 'Save as the default for every month',
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  makeDefault?: boolean;
}
