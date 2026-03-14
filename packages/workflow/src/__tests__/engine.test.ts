import { WorkflowEngine } from '../engine';
import { PluginRegistry } from '@ai2/plugin-runtime';
import type { WorkflowGraph } from '../types';
import type { PluginManifest } from '@ai2/plugin-runtime';

const samplePlugin: PluginManifest = {
  id: 'com.example.test',
  name: 'Test Plugin',
  version: '1.0.0',
  description: 'Test',
  author: 'Test',
  endpoint: 'http://localhost',
  actions: [{ id: 'run', description: 'Run', parameters: [] }],
};

function makeGraph(pluginId = 'com.example.test'): WorkflowGraph {
  return {
    id: 'wf-1',
    plan: 'test plan',
    status: 'pending',
    nodes: [
      {
        id: 'node-1',
        name: 'Step 1',
        pluginId,
        actionId: 'run',
        params: {},
        status: 'pending',
      },
    ],
  };
}

describe('WorkflowEngine', () => {
  let registry: PluginRegistry;

  beforeEach(() => {
    registry = new PluginRegistry();
    registry.register(samplePlugin);
  });

  it('executes a graph successfully', async () => {
    const engine = new WorkflowEngine({
      registry,
      executor: async () => ({ result: 'ok' }),
    });
    const result = await engine.execute(makeGraph());

    expect(result.status).toBe('done');
    expect(result.nodes[0].status).toBe('done');
    expect(result.nodes[0].output).toEqual({ result: 'ok' });
  });

  it('returns error when plugin is not registered', async () => {
    const engine = new WorkflowEngine({ registry });
    const result = await engine.execute(makeGraph('com.missing.plugin'));

    expect(result.status).toBe('error');
    expect(result.error).toMatch('not registered');
  });

  it('returns error when executor throws', async () => {
    const engine = new WorkflowEngine({
      registry,
      executor: async () => {
        throw new Error('executor failure');
      },
    });
    const result = await engine.execute(makeGraph());

    expect(result.status).toBe('error');
    expect(result.error).toBe('executor failure');
    expect(result.nodes[0].status).toBe('error');
  });

  it('passes previous node output to next executor', async () => {
    registry.register({
      ...samplePlugin,
      id: 'com.example.next',
    });

    const graph: WorkflowGraph = {
      id: 'wf-2',
      plan: 'two-step',
      status: 'pending',
      nodes: [
        { id: 'n1', name: 'N1', pluginId: 'com.example.test', actionId: 'run', params: {}, status: 'pending' },
        { id: 'n2', name: 'N2', pluginId: 'com.example.next', actionId: 'run', params: {}, status: 'pending' },
      ],
    };

    const received: unknown[] = [];
    const engine = new WorkflowEngine({
      registry,
      executor: async (_node, prev) => {
        received.push(prev);
        return { step: _node.id };
      },
    });

    await engine.execute(graph);
    expect(received[0]).toBeNull();
    expect(received[1]).toEqual({ step: 'n1' });
  });
});
