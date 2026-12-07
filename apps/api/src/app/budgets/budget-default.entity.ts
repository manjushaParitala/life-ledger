import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { numeric } from '../expenses/expense.entity';

/** The budget every month uses unless it has its own. Single row for now; one per user once auth lands. */
@Entity('budget_defaults')
export class BudgetDefaultEntity {
  @PrimaryColumn({ type: 'smallint', default: 1 })
  id!: number;

  @Column({ type: 'numeric', precision: 12, scale: 2, transformer: numeric })
  amount!: number;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
