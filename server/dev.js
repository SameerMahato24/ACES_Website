
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import './env.js';
import { createApiRouter } from './app.js';
import { initDatabase } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function startDev() {
  await initDatabase();

  const app = express();
  app.set('trust proxy', 1);

  app.use('/api', createApiRouter());

  const vite = await createViteServer({
    root: rootDir,
    server: {
      middlewareMode: true,
    },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const port = Number(process.env.PORT) || 3000;

  app.listen(port, '0.0.0.0', () => {
    console.log(`ACES Full-Stack Dev Server running at http://localhost:${port}`);
  });
}

startDev().catch((err) => {
  console.error('Failed to start ACES development server:', err);
  process.exit(1);
});
