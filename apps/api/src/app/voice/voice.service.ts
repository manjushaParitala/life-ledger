import {
  BadGatewayException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Anthropic, { CredentialsError } from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';
import {
  EXPENSE_AMOUNT_MAX,
  EXPENSE_CATEGORIES,
  EXPENSE_NOTE_MAX,
  EXPENSE_TITLE_MAX,
  NOTE_CONTENT_MAX,
  NOTE_TITLE_MAX,
  PAYMENT_METHODS,
  TASK_LISTS,
  TASK_PRIORITIES,
  TASK_TITLE_MAX,
  type VoiceDraft,
  type VoiceParseRequest,
} from '@life-ledger/shared-types';

const DEFAULT_MODEL = 'claude-opus-5-5';

/**
 * One flat shape for every kind keeps the schema simple for the model;
 * fields that don't apply to the chosen kind come back null.
 */
const Parsed = z.object({
  kind: z.enum(['note', 'task', 'expense', 'unknown']),
  title: z.string(),
  content: z.string().nullable(),
  reminderAt: z.string().nullable(),
  dueOn: z.string().nullable(),
  priority: z.enum(TASK_PRIORITIES).nullable(),
  list: z.enum(TASK_LISTS).nullable(),
  amount: z.number().nullable(),
  category: z.enum(EXPENSE_CATEGORIES).nullable(),
  method: z.enum(PAYMENT_METHODS).nullable(),
  spentOn: z.string().nullable(),
  reason: z.string().nullable(),
});
type Parsed = z.infer<typeof Parsed>;

const SYSTEM = `You turn one spoken command into a form for a personal organiser app. The text comes from speech recognition, so expect missing punctuation and misheard words; infer the intent.

Pick kind:
- "note": the user wants to write something down (title, description/body, optional reminder).
- "task": a to-do (optional due date, priority, list).
- "expense": money already spent (amount, what it was for).
- "unknown": the text is not a request to add one of these. Put a one-sentence explanation in reason.

Fields (use null for anything that does not apply to the kind or was not said):
- title: short, in the user's words, capitalised. For an expense, what was bought ("Groceries at DMart").
- content: note body only.
- reminderAt: note reminder, ISO 8601 date-time WITH the user's UTC offset, e.g. 2026-12-20T18:00:00+05:30.
- dueOn: task due date, YYYY-MM-DD.
- priority: task only; "urgent"/"important" means high. null if not said.
- list: task only, one of ${TASK_LISTS.join(', ')}; pick the obvious one or null.
- amount: expense only, a number in rupees ("2k" is 2000).
- category: expense only, one of ${EXPENSE_CATEGORIES.join(', ')}.
- method: expense only, one of ${PAYMENT_METHODS.join(', ')}; null if not said.
- spentOn: expense date, YYYY-MM-DD; "yesterday" etc. relative to now.

Resolve every relative date ("tomorrow", "next Friday", "20th Dec 6PM") against the user's current time and time zone given in the message. A time with no date means the next time that clock time occurs.`;

const YMD = /^\d{4}-\d{2}-\d{2}$/;
const validYmd = (s: string | null) =>
  s && YMD.test(s) && !Number.isNaN(Date.parse(s)) ? s : null;
const validDateTime = (s: string | null) =>
  s && !Number.isNaN(Date.parse(s)) ? new Date(s).toISOString() : null;
const clip = (s: string | null, max: number) => (s ?? '').trim().slice(0, max);

@Injectable()
export class VoiceService {
  private readonly logger = new Logger(VoiceService.name);
  private client: Anthropic | null = null;
  private readonly model: string;

  constructor(config: ConfigService) {
    this.model = config.get('VOICE_MODEL', DEFAULT_MODEL);
  }

  async parse(req: VoiceParseRequest): Promise<VoiceDraft> {
    const parsed = await this.ask(req);
    return this.toDraft(parsed, req.now.slice(0, 10));
  }

  private async ask({ text, now, timeZone }: VoiceParseRequest) {
    const client = this.getClient();
    // Haiku has no server-side refusal fallback; the others do.
    const fallback = !this.model.includes('haiku');
    try {
      const res = await client.beta.messages.parse({
        model: this.model,
        max_tokens: 4000,
        output_config: { effort: 'low', format: betaZodOutputFormat(Parsed) },
        ...(fallback && {
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
        }),
        system: SYSTEM,
        messages: [
          {
            role: 'user',
            content: `Current time: ${now} (${timeZone})\n\nCommand: ${text}`,
          },
        ],
      });
      if (res.stop_reason === 'refusal' || !res.parsed_output) {
        throw new BadGatewayException("Couldn't understand that command.");
      }
      return res.parsed_output;
    } catch (err) {
      if (
        err instanceof CredentialsError ||
        err instanceof Anthropic.AuthenticationError
      ) {
        throw this.notSetUp();
      }
      if (err instanceof Anthropic.RateLimitError) {
        throw new ServiceUnavailableException('Voice is busy, try again.');
      }
      if (err instanceof Anthropic.APIError) {
        this.logger.error(`Claude API ${err.status}: ${err.message}`);
        throw new BadGatewayException("Couldn't reach the voice service.");
      }
      throw err;
    }
  }

  private getClient(): Anthropic {
    if (this.client) return this.client;
    try {
      // Reads ANTHROPIC_API_KEY, or an `ant auth login` profile.
      this.client = new Anthropic();
      return this.client;
    } catch {
      throw this.notSetUp();
    }
  }

  private notSetUp() {
    return new ServiceUnavailableException(
      'Voice is not set up: run `ant auth login` or set ANTHROPIC_API_KEY.',
    );
  }

  /** Clamp and default the model's answer into a form the app's dialogs accept. */
  private toDraft(p: Parsed, today: string): VoiceDraft {
    switch (p.kind) {
      case 'note':
        return {
          kind: 'note',
          note: {
            title: clip(p.title, NOTE_TITLE_MAX),
            content: clip(p.content, NOTE_CONTENT_MAX),
            reminderAt: validDateTime(p.reminderAt),
          },
        };
      case 'task':
        return {
          kind: 'task',
          task: {
            title: clip(p.title, TASK_TITLE_MAX),
            dueOn: validYmd(p.dueOn),
            priority: p.priority ?? 'medium',
            list: p.list ?? 'Home',
          },
        };
      case 'expense': {
        const amount = Math.min(
          Math.max(Math.round((p.amount ?? 0) * 100) / 100, 0),
          EXPENSE_AMOUNT_MAX,
        );
        return {
          kind: 'expense',
          expense: {
            title: clip(p.title, EXPENSE_TITLE_MAX),
            amount,
            category: p.category ?? 'other',
            method: p.method ?? 'UPI',
            spentOn: validYmd(p.spentOn) ?? today,
            note: clip(p.content, EXPENSE_NOTE_MAX),
          },
        };
      }
      default:
        return {
          kind: 'unknown',
          reason: p.reason ?? "That didn't sound like a note, task or expense.",
        };
    }
  }
}
