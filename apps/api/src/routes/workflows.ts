import type { FastifyInstance } from 'fastify';
import { WorkflowPlanner, WorkflowEngine } from '@ai2/workflow';
import { createLLMProvider } from '@ai2/llm';
import { globalPluginRegistry } from './plugins';
import { authenticate } from '../middleware/auth';

export async function workflowRoutes(app: FastifyInstance): Promise<void> {
  /**
   * POST /workflows/compile
   * Body: { plan: string }
   * Returns: compiled WorkflowGraph (does NOT execute)
   */
  app.post<{ Body: { plan: string } }>(
    '/workflows/compile',
    {
      preHandler: [authenticate],
      schema: {
        body: {
          type: 'object',
          required: ['plan'],
          properties: { plan: { type: 'string', minLength: 1 } },
        },
      },
    },
    async (request, reply) => {
      const llm = createLLMProvider('openai');
      const planner = new WorkflowPlanner({ llm });
      try {
        const graph = await planner.compile(request.body.plan);
        return reply.send({ graph });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Compilation failed';
        return reply.code(500).send({ error: msg });
      }
    }
  );

  /**
   * POST /workflows/execute
   * Body: { plan: string }
   * Compiles and immediately executes the workflow.
   */
  app.post<{ Body: { plan: string } }>(
    '/workflows/execute',
    {
      preHandler: [authenticate],
      schema: {
        body: {
          type: 'object',
          required: ['plan'],
          properties: { plan: { type: 'string', minLength: 1 } },
        },
      },
    },
    async (request, reply) => {
      const llm = createLLMProvider('openai');
      const planner = new WorkflowPlanner({ llm });
      const engine = new WorkflowEngine({ registry: globalPluginRegistry });

      try {
        const graph = await planner.compile(request.body.plan);
        const result = await engine.execute(graph);
        return reply.send({ result });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Execution failed';
        return reply.code(500).send({ error: msg });
      }
    }
  );
}
