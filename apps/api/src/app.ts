import Fastify from 'fastify';
import fastifyJwt from '@fastify/jwt';
import fastifyCors from '@fastify/cors';
import fastifyRateLimit from '@fastify/rate-limit';
import { authRoutes } from './routes/auth';
import { pluginRoutes } from './routes/plugins';
import { workflowRoutes } from './routes/workflows';
import { developerRoutes } from './routes/developer';
import { tonyStarkRoutes } from './routes/tony-stark';
import { seedUsers } from './services/user-store';
import { registerAuthMiddleware } from './middleware/auth';

const JWT_SECRET = process.env.JWT_SECRET ?? 'ai2-dev-secret-change-in-production';

export async function buildApp() {
  const app = Fastify({
    logger: process.env.NODE_ENV !== 'test',
  });

  // Plugins
  await app.register(fastifyCors, { origin: true });
  await app.register(fastifyJwt, { secret: JWT_SECRET });
  await app.register(fastifyRateLimit, {
    global: false, // only apply where explicitly set
    max: 100,
    timeWindow: '1 minute',
  });

  // Auth middleware setup
  registerAuthMiddleware(app);

  // Routes
  await app.register(authRoutes);
  await app.register(pluginRoutes);
  await app.register(workflowRoutes);
  await app.register(developerRoutes);
  await app.register(tonyStarkRoutes);

  // Health check
  app.get('/health', async () => ({ status: 'ok', version: '0.1.0' }));

  return app;
}

export async function startServer() {
  const app = await buildApp();
  await seedUsers();

  const port = Number(process.env.PORT ?? 3001);
  const host = process.env.HOST ?? '0.0.0.0';

  await app.listen({ port, host });
  console.log(`AI2 API running at http://${host}:${port}`);

  return app;
}
