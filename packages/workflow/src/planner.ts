import type { LLMProvider } from '@ai2/llm';
import type { WorkflowGraph, WorkflowNode } from './types';
import { randomUUID } from 'crypto';

/**
 * System prompt instructing the LLM to produce a structured JSON workflow plan.
 */
const PLANNER_SYSTEM_PROMPT = `You are a workflow planning agent for the AI2 platform.
Given a natural-language task, produce a JSON array of workflow steps.
Each step must have: pluginId (string), actionId (string), name (string), params (object).
Respond ONLY with valid JSON – no markdown, no explanation.
Example: [{"pluginId":"com.example.search","actionId":"search","name":"Search the web","params":{"query":"..."}}]`;

export interface PlannerOptions {
  /** LLM provider to use for planning */
  llm: LLMProvider;
}

/**
 * WorkflowPlanner compiles a natural-language plan into a linear WorkflowGraph
 * by asking the LLM to decompose the task into ordered plugin calls.
 */
export class WorkflowPlanner {
  private llm: LLMProvider;

  constructor(options: PlannerOptions) {
    this.llm = options.llm;
  }

  /**
   * Compile a natural-language plan string into a WorkflowGraph.
   */
  async compile(plan: string): Promise<WorkflowGraph> {
    const result = await this.llm.complete({
      messages: [
        { role: 'system', content: PLANNER_SYSTEM_PROMPT },
        { role: 'user', content: plan },
      ],
      temperature: 0.2,
    });

    let steps: Array<{ pluginId: string; actionId: string; name: string; params: Record<string, unknown> }>;
    try {
      const parsed: unknown = JSON.parse(result.text);
      if (!Array.isArray(parsed)) {
        throw new Error(`WorkflowPlanner: expected a JSON array but got ${typeof parsed}`);
      }
      steps = parsed as typeof steps;
    } catch (err) {
      if (err instanceof SyntaxError) {
        throw new Error(`WorkflowPlanner: failed to parse LLM output as JSON. Raw: ${result.text}`);
      }
      throw err;
    }

    const nodes: WorkflowNode[] = steps.map((step, idx) => ({
      id: `node-${idx + 1}`,
      name: step.name ?? `Step ${idx + 1}`,
      pluginId: step.pluginId,
      actionId: step.actionId,
      params: step.params ?? {},
      status: 'pending',
    }));

    return {
      id: randomUUID(),
      plan,
      nodes,
      status: 'pending',
    };
  }
}
