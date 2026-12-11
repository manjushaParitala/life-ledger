import { Logger } from '@nestjs/common';
import type { DeepPartial, ObjectLiteral, Repository } from 'typeorm';

/** 'YYYY-MM-DD' for today + `days` (negative = past), in local time. */
export const dayOffset = (days: number, from = new Date()): string => {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/**
 * Insert sample rows once, only in development and only into an empty table,
 * so a fresh local DB shows something without ever touching real data.
 */
export async function seedIfEmpty<T extends ObjectLiteral>(
  repo: Repository<T>,
  rows: () => Partial<T>[],
): Promise<void> {
  if (process.env.NODE_ENV !== 'development') return;
  if (await repo.exists()) return;
  const saved = await repo.save(repo.create(rows() as DeepPartial<T>[]));
  new Logger('DevSeed').log(
    `Seeded ${saved.length} row(s) into ${repo.metadata.tableName}`,
  );
}
