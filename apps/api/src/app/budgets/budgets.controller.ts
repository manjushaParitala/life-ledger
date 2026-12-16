import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Put,
  Query,
} from '@nestjs/common';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { MONTH_KEY_PATTERN } from '@life-ledger/shared-types';
import { BudgetsService } from './budgets.service';
import { SetBudgetDto } from './dto/set-budget.dto';

const assertMonth = (month: string) => {
  if (!MONTH_KEY_PATTERN.test(month)) {
    throw new BadRequestException('month must look like YYYY-MM');
  }
};

@ApiTags('budgets')
@Controller('budgets')
export class BudgetsController {
  constructor(private readonly budgets: BudgetsService) {}

  /** Saved or overspent, month by month. Declared before ':month' so it isn't read as one. */
  @Get('history')
  @ApiQuery({
    name: 'current',
    example: '2026-12',
    description: "The caller's current month (YYYY-MM)",
  })
  history(@Query('current') current: string) {
    assertMonth(current ?? '');
    return this.budgets.history(current);
  }

  @Get(':month')
  @ApiParam({ name: 'month', example: '2026-11' })
  get(@Param('month') month: string) {
    assertMonth(month);
    return this.budgets.get(month);
  }

  @Put(':month')
  @ApiParam({ name: 'month', example: '2026-11' })
  set(@Param('month') month: string, @Body() dto: SetBudgetDto) {
    assertMonth(month);
    return this.budgets.set(month, dto);
  }
}
