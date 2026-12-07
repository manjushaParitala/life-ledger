import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  EXPENSE_CATEGORIES,
  EXPENSE_TITLE_MAX,
  PAYMENT_METHODS,
  type ExpenseCategory,
  type PaymentMethod,
} from '@life-ledger/shared-types';

/** Postgres returns numeric as a string; convert so the API sends numbers. */
export const numeric = {
  to: (v: number) => v,
  from: (v: string | null) => (v === null ? null : Number(v)),
};

@Entity('expenses')
@Index(['spentOn'])
export class ExpenseEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: EXPENSE_TITLE_MAX })
  title!: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, transformer: numeric })
  amount!: number;

  @Column({ type: 'enum', enum: EXPENSE_CATEGORIES })
  category!: ExpenseCategory;

  @Column({ type: 'enum', enum: PAYMENT_METHODS, default: 'UPI' })
  method!: PaymentMethod;

  /** Calendar date only (no time zone surprises). */
  @Column({ type: 'date' })
  spentOn!: string;

  @Column({ type: 'text', default: '' })
  note!: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
