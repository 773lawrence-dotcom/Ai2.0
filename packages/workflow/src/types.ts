/**
 * Workflow Node – a single step in a workflow graph.
 */
export interface WorkflowNode {
  /** Unique identifier for this node */
  id: string;
  /** Human-readable name */
  name: string;
  /** Plugin id to invoke */
  pluginId: string;
  /** Plugin action to call */
  actionId: string;
  /** Static parameters to pass to the plugin action */
  params: Record<string, unknown>;
  /** Output produced after execution */
  output?: unknown;
  /** Execution status */
  status: 'pending' | 'running' | 'done' | 'error';
  /** Error message if status is 'error' */
  error?: string;
}

/**
 * A compiled linear workflow graph.
 */
export interface WorkflowGraph {
  /** Unique workflow id */
  id: string;
  /** Original natural-language plan */
  plan: string;
  /** Ordered list of nodes to execute */
  nodes: WorkflowNode[];
  /** Overall workflow status */
  status: 'pending' | 'running' | 'done' | 'error';
}

/**
 * Result produced by executing a workflow.
 */
export interface WorkflowResult {
  workflowId: string;
  status: 'done' | 'error';
  nodes: WorkflowNode[];
  error?: string;
}
