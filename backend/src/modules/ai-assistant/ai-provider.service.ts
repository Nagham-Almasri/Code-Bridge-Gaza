import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ChatRole } from '../../common/enums/index.js';
import { error } from 'console';
export interface AiMessage {
  role: ChatRole;
  content: string;
}
@Injectable()
export class AiProviderService {
  private readonly logger = new Logger(AiProviderService.name);

  async generate(system: string, messages: AiMessage[]): Promise<string> {
    try {
      if (process.env.AI_PROVIDER === 'gemini') {
        return await this.callGemini(system, messages);
      }
      return this.mock(messages);
    } catch {
      this.logger.error(
        'AI generation failed',
        error instanceof Error ? error.stack : String(error),
      );

      throw new ServiceUnavailableException(
        'The AI assistant is temporarily unavailable. Please try again.',
      );
    }
  }

  private mock(messages: AiMessage[]) {
    const last = messages[messages.length - 1].content;
    return `[mock reply] I received: "${last}" (history: ${messages.length} messages)`;
  }
  private async callGemini(system: string, messages: AiMessage[]) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${process.env.AI_MODEL}:generateContent`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.AI_API_KEY ?? '',
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: messages.map((m) => ({
            role: m.role === ChatRole.ASSISTANT ? 'model' : 'user',
            parts: [{ text: m.content }],
          })),
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`AI provider error ${res.status}`);
      const data: any = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Empty AI reply');
      return text as string;
    } finally {
      clearTimeout(timer);
    }
  }
}
