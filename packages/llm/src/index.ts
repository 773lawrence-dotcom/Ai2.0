import type { LLMProvider } from './provider';
import { OpenAIProvider } from './openai-provider';

/**
 * Supported provider names.
 */
export type ProviderName = 'openai';

/**
 * Factory: create an LLM provider by name.
 * Defaults to 'openai'.
 */
export function createLLMProvider(
  provider: ProviderName = 'openai',
  apiKey?: string
): LLMProvider {
  switch (provider) {
    case 'openai':
      return new OpenAIProvider(apiKey);
    default:
      throw new Error(`Unknown LLM provider: ${provider}`);
  }
}

export type { LLMProvider, LLMMessage, LLMCompletionOptions, LLMCompletionResult } from './provider';
export { OpenAIProvider } from './openai-provider';
