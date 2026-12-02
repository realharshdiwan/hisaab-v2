import type { IncomingMessage, ServerResponse } from 'node:http';
import { createApiApp } from '../server/app.ts';
import { createStore, type Store } from '../server/store.ts';

type ApiApp = ReturnType<typeof createApiApp>;

let appPromise: Promise<ApiApp> | null = null;

async function getApp(): Promise<ApiApp> {
  if (!appPromise) {
    appPromise = (async () => {
      const store: Store = await createStore();
      return createApiApp({
        store,
        onRoomUpdate: () => {
          // Vercel serverless functions are stateless; clients sync via Supabase/polling.
        },
      });
    })().catch((err) => {
      appPromise = null;
      throw err;
    });
  }
  return appPromise;
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  const rawUrl = req.url ?? '/';
  const parsed = new URL(rawUrl, 'http://localhost');
  const rewrittenPath = parsed.searchParams.get('__path');
  if (rewrittenPath !== null) {
    parsed.searchParams.delete('__path');
    const qs = parsed.searchParams.toString();
    req.url = `/api/${rewrittenPath.replace(/^\/+/, '')}${qs ? `?${qs}` : ''}`;
  }

  const app = await getApp();
  await new Promise<void>((resolve) => {
    const done = () => resolve();
    res.once('finish', done);
    res.once('close', done);
    app(req as Parameters<ApiApp>[0], res as Parameters<ApiApp>[1]);
  });
}
