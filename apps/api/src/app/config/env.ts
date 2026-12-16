import { plainToInstance } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  validateSync,
} from 'class-validator';

export const APP_ENVS = ['development', 'test', 'production'] as const;
export type AppEnv = (typeof APP_ENVS)[number];

/** Short names accepted for NODE_ENV, each with its env-file suffix. */
const ALIASES: Record<string, AppEnv> = {
  dev: 'development',
  prod: 'production',
};
const SHORT: Record<AppEnv, string> = {
  development: 'dev',
  test: 'test',
  production: 'prod',
};

/** NODE_ENV as set by the shell (before any .env file loads); defaults to development. */
const rawEnv = process.env.NODE_ENV || 'development';
export const APP_ENV = (ALIASES[rawEnv] ?? rawEnv) as AppEnv;
if (APP_ENV !== rawEnv) process.env.NODE_ENV = APP_ENV;

/**
 * environments/.env.<NODE_ENV>, most specific first; ConfigModule keeps the
 * first value per key, and real process env vars always beat every file.
 * Development reads environments/.env.dev or .env.development (either works).
 */
export const ENV_FILES = [...new Set([SHORT[APP_ENV], APP_ENV])].flatMap(
  (n) => [`environments/.env.${n}.local`, `environments/.env.${n}`],
);

class EnvVars {
  @IsIn(APP_ENVS)
  NODE_ENV!: AppEnv;

  @IsInt()
  PORT!: number;

  @IsString() @IsNotEmpty() DB_HOST!: string;
  @IsInt() DB_PORT!: number;
  @IsString() @IsNotEmpty() DB_USER!: string;
  @IsString() @IsNotEmpty() DB_PASSWORD!: string;
  @IsString() @IsNotEmpty() DB_NAME!: string;

  @IsString() @IsNotEmpty() REDIS_HOST!: string;
  @IsInt() REDIS_PORT!: number;

  @IsString() @IsNotEmpty() JWT_ACCESS_SECRET!: string;
  @IsString() @IsNotEmpty() JWT_REFRESH_SECRET!: string;

  @IsOptional() @IsString() AWS_REGION?: string;

  @IsOptional() @IsString() SMTP_HOST?: string;
  @IsOptional() @IsInt() SMTP_PORT?: number;
  @IsOptional() @IsString() SMTP_USER?: string;
  @IsOptional() @IsString() SMTP_PASS?: string;
  @IsOptional() @IsString() MAIL_FROM?: string;
  @IsOptional() @IsString() REMINDER_EMAIL_TO?: string;
  @IsOptional() @IsString() WEB_URL?: string;

  @IsOptional() @IsString() ANTHROPIC_API_KEY?: string;
  @IsOptional() @IsString() VOICE_MODEL?: string;
}

/** Fail fast at boot with every bad var listed, instead of a vague DB error later. */
export function validateEnv(raw: Record<string, unknown>) {
  const env = plainToInstance(
    EnvVars,
    { NODE_ENV: APP_ENV, PORT: 3333, ...raw },
    { enableImplicitConversion: true },
  );
  const errors = validateSync(env, { skipMissingProperties: false });
  if (errors.length) {
    const lines = errors.map(
      (e) =>
        `  ${e.property}: ${Object.values(e.constraints ?? {}).join(', ')}`,
    );
    throw new Error(`Invalid environment (${APP_ENV}):\n${lines.join('\n')}`);
  }
  if (env.NODE_ENV === 'production') {
    const placeholders = Object.entries({ ...raw, ...env })
      .filter(([, v]) => typeof v === 'string' && v.includes('change-me'))
      .map(([k]) => k);
    if (placeholders.length) {
      throw new Error(
        `Refusing to start production with placeholder values: ${placeholders.join(', ')}`,
      );
    }
  }
  return { ...raw, ...env };
}
