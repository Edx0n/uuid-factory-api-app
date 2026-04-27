import { build } from './app';
const app = build();
app.listen({ port: Number(process.env.PORT) || 3000 }, (err) => {
  if (err) throw err;
  console.log('Server running at http://localhost:3000');
});