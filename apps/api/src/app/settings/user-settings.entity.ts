import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import type { UserSettings } from '@life-ledger/shared-types';

/** The user's preferences. Single row for now; one per user once auth lands. */
@Entity('user_settings')
export class UserSettingsEntity {
  @PrimaryColumn({ type: 'smallint', default: 1 })
  id!: number;

  /** Only what the user changed; defaults fill the rest on read. */
  @Column({ type: 'jsonb', default: {} })
  data!: Partial<UserSettings>;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
