import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import './env.js';
import { createApiRouter } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');

const app = express();
app.use('/api', createApiRouter());
app.use(express.static(distDir));

app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`ACES Production Server running at http://localhost:${port}`);
});
