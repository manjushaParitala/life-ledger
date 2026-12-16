import type { VoiceDraft, VoiceParseRequest } from '@life-ledger/shared-types';
import { format } from 'date-fns';
import { apiClient } from './apiClient';

/** Claude takes a few seconds; allow longer than the default timeout. */
const PARSE_TIMEOUT_MS = 45_000;

export const voiceApi = {
  /** Turn spoken words into a draft note, task or expense (nothing is saved). */
  parse: (text: string) => {
    const body: VoiceParseRequest = {
      text,
      // Local time with offset, so "tomorrow 6PM" means the user's 6PM.
      now: format(new Date(), "yyyy-MM-dd'T'HH:mm:ssxxx"),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
    return apiClient
      .post<VoiceDraft>('/voice/parse', body, { timeout: PARSE_TIMEOUT_MS })
      .then((r) => r.data);
  },
};
