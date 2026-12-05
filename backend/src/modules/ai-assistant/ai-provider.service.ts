import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ChatRole } from '../../common/enums/index.js';

export interface AiMessage {
  role: ChatRole;
  content: string;
}

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
// gemini-2.5-flash is no longer offered to new API keys.
const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
const REQUEST_TIMEOUT_MS = 30_000;
// Gemini answers 429 / 500 / 503 when it is busy; those usually pass within seconds.
const RETRY_STATUSES = new Set([429, 500, 503]);
const RETRY_DELAYS_MS = [1_000, 3_000];

class GeminiError extends Error {
  constructor(
    readonly status: number,
    details: string,
  ) {
    super(`Gemini responded ${status}: ${details.slice(0, 500)}`);
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Talks to the AI service. AI_PROVIDER picks it:
 * - "gemini": Google Gemini through its REST API (needs GEMINI_API_KEY)
 * - anything else, or no key: a mock reply, so the app runs and can be
 *   tested without a key.
 */
@Injectable()
export class AiProviderService {
  private readonly _logger = new Logger(AiProviderService.name);

  constructor(private readonly _config: ConfigService) {}

  get usesMock() {
    return (
      this._config.get<string>('AI_PROVIDER') !== 'gemini' ||
      !this._config.get<string>('GEMINI_API_KEY')
    );
  }

  async generate(system: string, messages: AiMessage[]): Promise<string> {
    if (this.usesMock) return this._mock(messages);
    try {
      for (let attempt = 0; ; attempt++) {
        try {
          return await this._callGemini(system, messages);
        } catch (error) {
          const retryable = error instanceof GeminiError && RETRY_STATUSES.has(error.status);
          if (!retryable || attempt >= RETRY_DELAYS_MS.length) throw error;
          this._logger.warn(`Gemini busy (${error.status}), retrying in ${RETRY_DELAYS_MS[attempt]} ms`);
          await sleep(RETRY_DELAYS_MS[attempt]);
        }
      }
    } catch (error) {
      this._logger.error(
        'AI generation failed',
        error instanceof Error ? error.stack : String(error),
      );
      throw new ServiceUnavailableException(
        'The AI assistant is temporarily unavailable. Please try again later.',
      );
    }
  }

  private async _callGemini(system: string, messages: AiMessage[]) {
    const model = this._config.get<string>('GEMINI_MODEL') || DEFAULT_GEMINI_MODEL;
    const apiKey = this._config.getOrThrow<string>('GEMINI_API_KEY');

    const response = await fetch(`${GEMINI_URL}/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        // Gemini calls the assistant's turns "model".
        contents: messages.map((m) => ({
          role: m.role === ChatRole.ASSISTANT ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
      }),
    });

    if (!response.ok) {
      const details = await response.text().catch(() => '');
      throw new GeminiError(response.status, details);
    }

    const data = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? '')
      .join('')
      .trim();
    if (!text) throw new Error('Gemini returned an empty reply');
    return text;
  }

  private _mock(messages: AiMessage[]) {
    const last = messages[messages.length - 1]?.content ?? '';
    return (
      `(Mock reply: set AI_PROVIDER=gemini and GEMINI_API_KEY to get real answers.)\n` +
      `You asked: "${last.slice(0, 200)}"`
    );
  }
}
