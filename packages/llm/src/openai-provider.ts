import OpenAI from 'openai';
import type { LLMCompletionOptions, LLMCompletionResult, LLMProvider } from './provider';

/** Default model used when none is specified */
const DEFAULT_MODEL = 'gpt-5.2';

/**
 * OpenAI-based LLM provider.
 *
 * Reads the API key from the EMERGENT_LLM_KEY environment variable.
 */
export class OpenAIProvider implements LLMProvider {
  readonly name = 'openai';
  private client: OpenAI;

  constructor(apiKey?: string) {
    const key = apiKey ?? process.env.EMERGENT_LLM_KEY;
    if (!key) {
      throw new Error(
        'OpenAI API key not found. Set the EMERGENT_LLM_KEY environment variable.'
      );
    }
    this.client = new OpenAI({ apiKey: key });
  }

  async complete(options: LLMCompletionOptions): Promise<LLMCompletionResult> {
    const model = options.model ?? DEFAULT_MODEL;

    const response = await this.client.chat.completions.create({
      model,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens,
      messages: options.messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    });

    const choice = response.choices[0];
    const text = choice?.message?.content ?? '';

    return {
      text,
      promptTokens: response.usage?.prompt_tokens,
      completionTokens: response.usage?.completion_tokens,
      raw: response,
    };
  }
}
