import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Put,
} from '@nestjs/common';
import { ApiParam, ApiTags } from '@nestjs/swagger';
import { MONTH_KEY_PATTERN } from '@life-ledger/shared-types';
import { BudgetsService } from './budgets.service';
import { SetBudgetDto } from './dto/set-budget.dto';

const assertMonth = (month: string) => {
  if (!MONTH_KEY_PATTERN.test(month)) {
    throw new BadRequestException('month must look like YYYY-MM');
  }
};

@ApiTags('budgets')
@ApiParam({ name: 'month', example: '2026-11' })
@Controller('budgets')
export class BudgetsController {
  constructor(private readonly budgets: BudgetsService) {}

  @Get(':month')
  get(@Param('month') month: string) {
    assertMonth(month);
    return this.budgets.get(month);
  }

  @Put(':month')
  set(@Param('month') month: string, @Body() dto: SetBudgetDto) {
    assertMonth(month);
    return this.budgets.set(month, dto);
  }
}
