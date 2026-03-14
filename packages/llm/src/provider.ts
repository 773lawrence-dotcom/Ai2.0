/**
 * Abstract LLM provider interface.
 * All concrete providers must implement this contract.
 */
export interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface LLMCompletionOptions {
  /** Model identifier – defaults to provider default */
  model?: string;
  /** Sampling temperature 0-2 */
  temperature?: number;
  /** Maximum tokens to generate */
  maxTokens?: number;
  /** Conversation history */
  messages: LLMMessage[];
}

export interface LLMCompletionResult {
  /** The generated text */
  text: string;
  /** Prompt tokens used (if reported by provider) */
  promptTokens?: number;
  /** Completion tokens used (if reported by provider) */
  completionTokens?: number;
  /** Raw provider-specific metadata */
  raw?: unknown;
}

export interface LLMProvider {
  /** Human-readable provider name */
  readonly name: string;
  /**
   * Send a completion request to the underlying LLM.
   */
  complete(options: LLMCompletionOptions): Promise<LLMCompletionResult>;
}
