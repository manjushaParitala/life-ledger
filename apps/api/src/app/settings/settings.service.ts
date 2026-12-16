import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DEFAULT_SETTINGS, type UserSettings } from '@life-ledger/shared-types';
import { UserSettingsEntity } from './user-settings.entity';
import { UpdateSettingsDto } from './dto/update-settings.dto';

const ROW_ID = 1;

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(UserSettingsEntity)
    private readonly repo: Repository<UserSettingsEntity>,
  ) {}

  /** Saved choices over the defaults; keys we no longer know are dropped. */
  async get(): Promise<UserSettings> {
    const row = await this.repo.findOneBy({ id: ROW_ID });
    const saved = row?.data ?? {};
    const merged = { ...DEFAULT_SETTINGS };
    for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof UserSettings)[]) {
      if (saved[key] !== undefined)
        Object.assign(merged, { [key]: saved[key] });
    }
    return merged;
  }

  async update(patch: UpdateSettingsDto): Promise<UserSettings> {
    const row = await this.repo.findOneBy({ id: ROW_ID });
    // Plain object: the DTO instance would carry class-transformer metadata.
    const changes = JSON.parse(JSON.stringify(patch)) as Partial<UserSettings>;
    await this.repo.save({ id: ROW_ID, data: { ...row?.data, ...changes } });
    return this.get();
  }

  /** Back to defaults: forget everything saved. */
  async reset(): Promise<UserSettings> {
    await this.repo.delete({ id: ROW_ID });
    return DEFAULT_SETTINGS;
  }
}
