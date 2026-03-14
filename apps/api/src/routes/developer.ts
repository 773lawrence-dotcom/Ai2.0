import type { FastifyInstance } from 'fastify';
import { authenticate } from '../middleware/auth';

/**
 * Developer Hub routes – skeleton with Stripe integration placeholders.
 */
export async function developerRoutes(app: FastifyInstance): Promise<void> {
  /**
   * GET /developer/dashboard
   * Returns developer portal overview data.
   */
  app.get('/developer/dashboard', { preHandler: [authenticate] }, async (request, reply) => {
    return reply.send({
      message: 'Developer Hub',
      user: request.user,
      features: [
        { name: 'Plugin Registry', status: 'available', path: '/plugins' },
        { name: 'Workflow Engine', status: 'available', path: '/workflows' },
        { name: 'Billing (Stripe)', status: 'coming_soon', path: '/developer/billing' },
        { name: 'API Keys', status: 'coming_soon', path: '/developer/keys' },
      ],
    });
  });

  /**
   * GET /developer/billing
   * Stripe billing portal placeholder.
   */
  app.get('/developer/billing', { preHandler: [authenticate] }, async (_request, reply) => {
    return reply.send({
      message: 'Stripe billing integration – coming soon',
      placeholder: true,
      stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
    });
  });

  /**
   * POST /developer/billing/checkout
   * Creates a Stripe checkout session (placeholder).
   */
  app.post<{ Body: { priceId: string } }>(
    '/developer/billing/checkout',
    { preHandler: [authenticate] },
    async (_request, reply) => {
      if (!process.env.STRIPE_SECRET_KEY) {
        return reply.code(503).send({
          error: 'Stripe not configured. Set STRIPE_SECRET_KEY environment variable.',
        });
      }
      // TODO: integrate Stripe SDK once billing is fully implemented
      return reply.send({
        message: 'Checkout session placeholder',
        checkoutUrl: 'https://checkout.stripe.com/placeholder',
      });
    }
  );

  /**
   * GET /developer/keys
   * API key management placeholder.
   */
  app.get('/developer/keys', { preHandler: [authenticate] }, async (_request, reply) => {
    return reply.send({
      message: 'API key management – coming soon',
      placeholder: true,
    });
  });
}
