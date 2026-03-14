import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { UserRole } from '../services/user-store';

export interface JwtPayload {
  id: string;
  email: string;
  role: UserRole;
}

/**
 * Middleware: verify JWT and attach user to request.
 */
export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  try {
    await request.jwtVerify<JwtPayload>();
  } catch {
    reply.code(401).send({ error: 'Unauthorized' });
  }
}

/**
 * Role-based access control middleware factory.
 */
export function requireRole(...roles: UserRole[]) {
  return async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
    const payload = request.user as JwtPayload | undefined;
    if (!payload) {
      reply.code(401).send({ error: 'Unauthorized' });
      return;
    }
    if (!roles.includes(payload.role)) {
      reply.code(403).send({ error: 'Forbidden: insufficient role' });
      return;
    }
  };
}

/**
 * Register the auth middleware on a Fastify instance.
 */
export function registerAuthMiddleware(_app: FastifyInstance): void {
  // @fastify/jwt handles user decoration via jwtVerify
}
