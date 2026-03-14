import { createLLMProvider, OpenAIProvider } from '../index';

describe('createLLMProvider', () => {
  it('returns an OpenAIProvider for "openai"', () => {
    const provider = createLLMProvider('openai', 'test-key');
    expect(provider).toBeInstanceOf(OpenAIProvider);
    expect(provider.name).toBe('openai');
  });

  it('throws for unknown provider', () => {
    expect(() => createLLMProvider('unknown' as any, 'test-key')).toThrow(
      'Unknown LLM provider: unknown'
    );
  });

  it('throws when no API key is provided and env var is absent', () => {
    const originalKey = process.env.EMERGENT_LLM_KEY;
    delete process.env.EMERGENT_LLM_KEY;
    expect(() => new OpenAIProvider()).toThrow('EMERGENT_LLM_KEY');
    if (originalKey !== undefined) {
      process.env.EMERGENT_LLM_KEY = originalKey;
    }
  });

  it('reads API key from EMERGENT_LLM_KEY environment variable', () => {
    process.env.EMERGENT_LLM_KEY = 'env-test-key';
    const provider = createLLMProvider('openai');
    expect(provider).toBeInstanceOf(OpenAIProvider);
    delete process.env.EMERGENT_LLM_KEY;
  });
});
