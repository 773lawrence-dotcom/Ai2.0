import type { FastifyInstance } from 'fastify';
import { PluginRegistry } from '@ai2/plugin-runtime';
import type { PluginManifest } from '@ai2/plugin-runtime';
import { authenticate, requireRole } from '../middleware/auth';

/** Singleton registry shared across routes */
export const globalPluginRegistry = new PluginRegistry();

export async function pluginRoutes(app: FastifyInstance): Promise<void> {
  /**
   * GET /plugins – list all registered plugins
   * Requires: authenticated user
   */
  app.get('/plugins', { preHandler: [authenticate] }, async (_request, reply) => {
    return reply.send({ plugins: globalPluginRegistry.list() });
  });

  /**
   * GET /plugins/:id – get a single plugin
   */
  app.get<{ Params: { id: string } }>(
    '/plugins/:id',
    { preHandler: [authenticate] },
    async (request, reply) => {
      const plugin = globalPluginRegistry.get(request.params.id);
      if (!plugin) {
        return reply.code(404).send({ error: 'Plugin not found' });
      }
      return reply.send({ plugin });
    }
  );

  /**
   * POST /plugins – register a new plugin (developer/admin only)
   */
  app.post<{ Body: PluginManifest }>(
    '/plugins',
    { preHandler: [authenticate, requireRole('developer', 'admin')] },
    async (request, reply) => {
      const body = request.body as PluginManifest;
      try {
        globalPluginRegistry.register(body);
        return reply.code(201).send({ message: 'Plugin registered', id: body.id });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Registration failed';
        return reply.code(409).send({ error: msg });
      }
    }
  );

  /**
   * DELETE /plugins/:id – unregister a plugin (admin only)
   */
  app.delete<{ Params: { id: string } }>(
    '/plugins/:id',
    { preHandler: [authenticate, requireRole('admin')] },
    async (request, reply) => {
      const removed = globalPluginRegistry.unregister(request.params.id);
      if (!removed) {
        return reply.code(404).send({ error: 'Plugin not found' });
      }
      return reply.send({ message: 'Plugin removed' });
    }
  );
}
