
import { AsyncLocalStorage } from 'node:async_hooks';
import express from 'express';
import { handleAsNodeRequest } from 'cloudflare:node';

import { createApiRouter } from './app.js';
import { createHyperdriveClient } from './db.js';

// Keeps each request's database connection, environment and
// Cloudflare execution context isolated from concurrent requests.
const requestContext = new AsyncLocalStorage();

// Database adapter: the existing API uses database.query()
// and withAuthorizedTransaction(), both of which can use this adapter.
const database = {
  query(...args) {
    const store = requestContext.getStore();

    if (!store?.database) {
      throw new Error('No database connection is available for this request.');
    }

    return store.database.query(...args);
  },
};

// Give the existing authentication and email code access to
// the current request's Cloudflare environment variables.
const runtimeEnv = new Proxy(
  {},
  {
    get(_target, property) {
      const store = requestContext.getStore();
      return store?.env?.[property];
    },
  }
);

// Forward background tasks to the actual Cloudflare execution context.
const executionContext = {
  waitUntil(promise) {
    const store = requestContext.getStore();

    if (!store?.ctx) {
      throw new Error('Cloudflare execution context is unavailable.');
    }

    return store.ctx.waitUntil(promise);
  },
};

// Create Express once so its routes and rate-limit counters
// are not recreated for every incoming request.
const app = express();

app.set('trust proxy', 1);

app.use(
  '/api',
  createApiRouter({
    database,
    env: runtimeEnv,
    executionContext,
  })
);

// API fallback.
app.use('/api', (_req, res) => {
  res.status(404).json({
    error: 'API endpoint not found.',
  });
});

// The React frontend is served by Cloudflare Static Assets,
// so this Worker only handles API requests.
app.use((_req, res) => {
  res.status(404).json({
    error: 'Not found.',
  });
});

// Cloudflare routes requests to this Node.js HTTP server.
app.listen(3000);

// Export the Cloudflare Worker handler.
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (!url.pathname.startsWith('/api/')) {
      return new Response('Not Found', {
        status: 404,
      });
    }

    if (!env.HYPERDRIVE?.connectionString) {
      console.error('Cloudflare Hyperdrive binding is missing.');

      return Response.json(
        { error: 'Database service is not configured.' },
        { status: 503 }
      );
    }

    let client;

    try {
      // Create a request-scoped PostgreSQL client through Hyperdrive.
      client = await createHyperdriveClient(
        env.HYPERDRIVE.connectionString
      );

      await client.connect();
    } catch (error) {
      console.error(
        'Cloudflare database connection failed:',
        error
      );

      return Response.json(
        { error: 'Database temporarily unavailable.' },
        { status: 503 }
      );
    }

    // Run Express with the correct request-specific context.
    return requestContext.run(
      {
        database: client,
        env,
        ctx,
      },
      () => handleAsNodeRequest(3000, request)
    );
  },
};
