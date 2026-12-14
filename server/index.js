
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import './env.js';
import { createApiRouter } from './app.js';
import { initDatabase } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');

async function startServer() {
  await initDatabase();

  const app = express();
  app.set('trust proxy', 1);

  app.use('/api', createApiRouter());
  app.use(express.static(distDir));

  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });

  const port = Number(process.env.PORT) || 3000;

  app.listen(port, '0.0.0.0', () => {
    console.log(`ACES Production Server running on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ACES server:', err);
  process.exit(1);
});
