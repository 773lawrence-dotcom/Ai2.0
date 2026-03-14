import type { FastifyInstance } from 'fastify';
import { WorkflowPlanner, WorkflowEngine } from '@ai2/workflow';
import { createLLMProvider } from '@ai2/llm';
import { globalPluginRegistry } from './plugins';
import { authenticate } from '../middleware/auth';

const TONY_STARK_TRIGGER = /tony[- ]?stark/i;

/**
 * Tony-Stark Activation Hook
 *
 * Listens for the phrase "Tony-Stark" in user commands and routes
 * the full command text to the planner agent for execution.
 */
export async function tonyStarkRoutes(app: FastifyInstance): Promise<void> {
  /**
   * POST /activate
   * Body: { command: string }
   *
   * When the command contains "Tony-Stark", routes it to the planner.
   * Otherwise returns a 400 indicating the trigger was not detected.
   */
  app.post<{ Body: { command: string } }>(
    '/activate',
    {
      preHandler: [authenticate],
      schema: {
        body: {
          type: 'object',
          required: ['command'],
          properties: { command: { type: 'string', minLength: 1 } },
        },
      },
    },
    async (request, reply) => {
      const { command } = request.body;

      if (!TONY_STARK_TRIGGER.test(command)) {
        return reply.code(400).send({
          error: 'Activation phrase not detected. Include "Tony-Stark" in your command.',
          triggered: false,
        });
      }

      // Strip the trigger phrase and pass the remainder as the plan
      const plan = command.replace(TONY_STARK_TRIGGER, '').trim() || command;

      try {
        const llm = createLLMProvider('openai');
        const planner = new WorkflowPlanner({ llm });
        const engine = new WorkflowEngine({ registry: globalPluginRegistry });

        const graph = await planner.compile(plan);
        const result = await engine.execute(graph);

        return reply.send({
          triggered: true,
          activationPhrase: 'Tony-Stark',
          plan,
          result,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Planner error';
        return reply.code(500).send({ error: msg, triggered: true });
      }
    }
  );
}
