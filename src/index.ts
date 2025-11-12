import { createBullBoard } from '@bull-board/api';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { FastifyAdapter } from '@bull-board/fastify';
import fastify, { FastifyRequest, FastifyReply } from 'fastify';
import { env } from './env';
import { createQueue, setupQueueProcessor } from './queue';

interface AddJobQueryString {
  id: string;
  email: string;
}

const run = async () => {
  const welcomeEmailQueue = createQueue('WelcomeEmailQueue');
  await setupQueueProcessor(welcomeEmailQueue.name);

  const server = fastify();

  // API route to add jobs - MUST BE BEFORE Bull Board registration
  server.get<{ Querystring: AddJobQueryString }>(
    '/add-job',
    {
      schema: {
        querystring: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            id: { type: 'string' },
            email: { type: 'string' },
          },
        },
      },
    },
    async (req, reply) => {
      if (!req.query.email || !req.query.id) {
        return reply.status(400).send({
          error: 'Requests must contain both an id and an email',
        });
      }

      const { email, id } = req.query;
      await welcomeEmailQueue.add(`WelcomeEmail-${id}`, { email });

      return { ok: true };
    }
  );

  // Setup Bull Board AFTER routes
  const serverAdapter = new FastifyAdapter();
  serverAdapter.setBasePath('/');
  
  createBullBoard({
    queues: [new BullMQAdapter(welcomeEmailQueue)],
    serverAdapter,
  });

  // Register Bull Board plugin
  server.register(serverAdapter.registerPlugin(), {
    prefix: '/',
  });

  await server.listen({ port: env.PORT, host: '0.0.0.0' });
  
  console.log(`Server running on http://0.0.0.0:${env.PORT}`);
  console.log(
    `To populate the queue and demo the UI, run: curl https://${env.RAILWAY_STATIC_URL}/add-job?id=1&email=hello%40world.com`
  );
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
