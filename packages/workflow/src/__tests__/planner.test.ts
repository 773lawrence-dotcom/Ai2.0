import { WorkflowPlanner } from '../planner';
import type { LLMProvider, LLMCompletionOptions, LLMCompletionResult } from '@ai2/llm';

function makeMockLLM(response: string): LLMProvider {
  return {
    name: 'mock',
    async complete(_opts: LLMCompletionOptions): Promise<LLMCompletionResult> {
      return { text: response };
    },
  };
}

describe('WorkflowPlanner', () => {
  it('compiles a plan into a workflow graph', async () => {
    const steps = [
      { pluginId: 'com.example.search', actionId: 'search', name: 'Search', params: { query: 'test' } },
    ];
    const planner = new WorkflowPlanner({ llm: makeMockLLM(JSON.stringify(steps)) });
    const graph = await planner.compile('Search for test');

    expect(graph.nodes).toHaveLength(1);
    expect(graph.nodes[0].pluginId).toBe('com.example.search');
    expect(graph.nodes[0].status).toBe('pending');
    expect(graph.status).toBe('pending');
    expect(graph.plan).toBe('Search for test');
  });

  it('throws when LLM returns invalid JSON', async () => {
    const planner = new WorkflowPlanner({ llm: makeMockLLM('not json') });
    await expect(planner.compile('Do something')).rejects.toThrow('failed to parse LLM output');
  });

  it('throws when LLM returns non-array JSON', async () => {
    const planner = new WorkflowPlanner({ llm: makeMockLLM('{"key":"value"}') });
    await expect(planner.compile('Do something')).rejects.toThrow('expected a JSON array');
  });

  it('assigns sequential node ids', async () => {
    const steps = [
      { pluginId: 'p1', actionId: 'a1', name: 'Step 1', params: {} },
      { pluginId: 'p2', actionId: 'a2', name: 'Step 2', params: {} },
    ];
    const planner = new WorkflowPlanner({ llm: makeMockLLM(JSON.stringify(steps)) });
    const graph = await planner.compile('Multi-step task');

    expect(graph.nodes[0].id).toBe('node-1');
    expect(graph.nodes[1].id).toBe('node-2');
  });
});
