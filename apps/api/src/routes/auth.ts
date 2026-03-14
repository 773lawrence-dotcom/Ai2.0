import type { FastifyInstance } from 'fastify';
import { findUserByEmail, verifyPassword } from '../services/user-store';
import type { JwtPayload } from '../middleware/auth';

export async function authRoutes(app: FastifyInstance): Promise<void> {
  /**
   * POST /auth/login
   * Body: { email, password }
   * Returns: { token }
   */
  app.post<{ Body: { email: string; password: string } }>(
    '/auth/login',
    {
      config: {
        rateLimit: {
          max: 10,
          timeWindow: '1 minute',
        },
      },
      schema: {
        body: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 1 },
          },
        },
      },
    },
    async (request, reply) => {
      const { email, password } = request.body;
      const user = findUserByEmail(email);
      if (!user) {
        return reply.code(401).send({ error: 'Invalid credentials' });
      }

      const valid = await verifyPassword(password, user.passwordHash);
      if (!valid) {
        return reply.code(401).send({ error: 'Invalid credentials' });
      }

      const payload: JwtPayload = { id: user.id, email: user.email, role: user.role };
      const token = app.jwt.sign(payload, { expiresIn: '8h' });

      return reply.send({ token, user: { id: user.id, email: user.email, role: user.role, name: user.name } });
    }
  );

  /**
   * GET /auth/me
   * Requires: Bearer token
   */
  app.get(
    '/auth/me',
    {
      config: {
        rateLimit: {
          max: 60,
          timeWindow: '1 minute',
        },
      },
      preHandler: [async (req, rep) => { try { await req.jwtVerify(); } catch { rep.code(401).send({ error: 'Unauthorized' }); } }],
    },
    async (request, reply) => {
      return reply.send({ user: request.user });
    }
  );
}
