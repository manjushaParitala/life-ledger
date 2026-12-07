import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { ExpenseEntity } from './expense.entity';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';

/** First and last calendar day of a 'YYYY-MM' month, as 'YYYY-MM-DD'. */
const monthRange = (month: string): [string, string] => {
  const [y, m] = month.split('-').map(Number);
  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return [`${month}-01`, `${month}-${String(lastDay).padStart(2, '0')}`];
};

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(ExpenseEntity)
    private readonly expenses: Repository<ExpenseEntity>,
  ) {}

  /** Newest first; optionally limited to one month. */
  findAll(month?: string): Promise<ExpenseEntity[]> {
    return this.expenses.find({
      where: month ? { spentOn: Between(...monthRange(month)) } : {},
      order: { spentOn: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<ExpenseEntity> {
    const expense = await this.expenses.findOneBy({ id });
    if (!expense) throw new NotFoundException(`Expense ${id} not found`);
    return expense;
  }

  create(dto: CreateExpenseDto): Promise<ExpenseEntity> {
    return this.expenses.save(
      this.expenses.create({
        ...dto,
        title: dto.title.trim(),
        note: dto.note?.trim() ?? '',
      }),
    );
  }

  async update(id: string, dto: UpdateExpenseDto): Promise<ExpenseEntity> {
    const expense = await this.findOne(id);
    Object.assign(expense, dto);
    return this.expenses.save(expense);
  }

  async remove(id: string): Promise<void> {
    const { affected } = await this.expenses.delete({ id });
    if (!affected) throw new NotFoundException(`Expense ${id} not found`);
  }
}
