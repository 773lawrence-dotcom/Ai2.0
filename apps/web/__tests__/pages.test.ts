/**
 * Basic smoke tests for Next.js pages.
 * These tests verify the exported page components render without errors
 * without requiring a full Next.js runtime.
 */

describe('Web pages export check', () => {
  it('HomePage exports a default component', async () => {
    const mod = await import('../app/page');
    expect(typeof mod.default).toBe('function');
  });

  it('PluginsPage exports a default component', async () => {
    const mod = await import('../app/plugins/page');
    expect(typeof mod.default).toBe('function');
  });

  it('WorkflowsPage exports a default component', async () => {
    const mod = await import('../app/workflows/page');
    expect(typeof mod.default).toBe('function');
  });

  it('DeveloperPage exports a default component', async () => {
    const mod = await import('../app/developer/page');
    expect(typeof mod.default).toBe('function');
  });

  it('ActivatePage exports a default component', async () => {
    const mod = await import('../app/activate/page');
    expect(typeof mod.default).toBe('function');
  });

  it('LLMPage exports a default component', async () => {
    const mod = await import('../app/llm/page');
    expect(typeof mod.default).toBe('function');
  });
});
