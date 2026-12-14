import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  TASK_LISTS,
  TASK_PRIORITIES,
  TASK_TITLE_MAX,
  type TaskList,
  type TaskPriority,
} from '@life-ledger/shared-types';

@Entity('tasks')
@Index(['done', 'dueOn'])
export class TaskEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: TASK_TITLE_MAX })
  title!: string;

  /** Calendar date only; null = no due date. */
  @Column({ type: 'date', nullable: true })
  dueOn!: string | null;

  @Column({ type: 'enum', enum: TASK_PRIORITIES, default: 'medium' })
  priority!: TaskPriority;

  @Column({ type: 'enum', enum: TASK_LISTS, default: 'Home' })
  list!: TaskList;

  @Column({ type: 'boolean', default: false })
  done!: boolean;

  /** The dueOn a reminder email was sent for; a new due date re-arms it. */
  @Column({ type: 'date', nullable: true, select: false })
  reminderSentFor!: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
