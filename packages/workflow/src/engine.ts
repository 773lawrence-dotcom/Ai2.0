import type { PluginRegistry } from '@ai2/plugin-runtime';
import type { WorkflowGraph, WorkflowNode, WorkflowResult } from './types';

/** Executor callback: called for each node to perform the actual plugin call */
export type NodeExecutor = (
  node: WorkflowNode,
  previousOutput: unknown
) => Promise<unknown>;

export interface WorkflowEngineOptions {
  registry: PluginRegistry;
  /** Custom executor – defaults to a no-op that returns an empty object */
  executor?: NodeExecutor;
}

/**
 * WorkflowEngine executes a compiled WorkflowGraph node-by-node.
 * It passes the output of each node as context to the next.
 */
export class WorkflowEngine {
  private registry: PluginRegistry;
  private executor: NodeExecutor;

  constructor(options: WorkflowEngineOptions) {
    this.registry = options.registry;
    this.executor = options.executor ?? defaultExecutor;
  }

  /**
   * Execute a workflow graph and return results.
   */
  async execute(graph: WorkflowGraph): Promise<WorkflowResult> {
    graph.status = 'running';
    let previousOutput: unknown = null;

    for (const node of graph.nodes) {
      // Validate plugin exists
      if (!this.registry.has(node.pluginId)) {
        node.status = 'error';
        node.error = `Plugin "${node.pluginId}" is not registered`;
        graph.status = 'error';
        return buildResult(graph, `Plugin "${node.pluginId}" is not registered`);
      }

      node.status = 'running';
      try {
        node.output = await this.executor(node, previousOutput);
        node.status = 'done';
        previousOutput = node.output;
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        node.status = 'error';
        node.error = message;
        graph.status = 'error';
        return buildResult(graph, message);
      }
    }

    graph.status = 'done';
    return buildResult(graph);
  }
}

function buildResult(graph: WorkflowGraph, error?: string): WorkflowResult {
  return {
    workflowId: graph.id,
    status: error ? 'error' : 'done',
    nodes: graph.nodes,
    error,
  };
}

/** Default no-op executor */
const defaultExecutor: NodeExecutor = async (_node, _prev) => ({});
