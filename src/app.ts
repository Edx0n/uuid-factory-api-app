import fastify from 'fastify';
import idRoutes from './routes/ids';
export const build = () => {
  const app = fastify();
  app.register(idRoutes, { prefix: '/api/ids' });
  return app;
};