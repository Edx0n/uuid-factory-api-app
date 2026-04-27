import { FastifyInstance } from 'fastify';
import store from '../store/memory';
import { generateId } from '../services/id.service';
import { GenerateParams } from '../schemas/id.schema';
export default async function (fastify: FastifyInstance) {
  fastify.get('/', async () => Array.from(store.values()));
  fastify.post('/generate', async (req) => {
    const { type, count } = GenerateParams.parse(req.body);
    const results = [];
    for (let i = 0; i < count; i++) {
      const id = { id: generateId(type), type, createdAt: new Date().toISOString() };
      store.set(id.id, id);
      results.push(id);
    }
    return results;
  });
  fastify.get('/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    const entry = store.get(id);
    if (!entry) return reply.status(404).send({ error: 'Not found' });
    return entry;
  });
}