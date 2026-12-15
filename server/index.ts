import path from 'node:path';
import { pathToFileURL } from 'node:url';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { contactRouter } from './routes/contact.js';
import { portfolioRouter } from './routes/portfolio.js';

export function createApp() {
  const app = express();

  const allowedOrigin = process.env.CORS_ORIGIN?.trim();
  app.use(
    cors(
      allowedOrigin
        ? { origin: allowedOrigin.split(',').map((s) => s.trim()) }
        : undefined
    )
  );
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'joshua-portfolio-api',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/portfolio', portfolioRouter);
  app.use('/api/contact', contactRouter);

  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  app.use(
    (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
      console.error('API error:', err);
      res.status(500).json({
        ok: false,
        error: 'Internal server error.',
      });
    }
  );

  return app;
}

const port = Number(process.env.PORT || 3001);
const isDirectRun =
  Boolean(process.argv[1]) &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isDirectRun) {
  const app = createApp();
  app.listen(port, () => {
    console.log(`Portfolio API running on http://localhost:${port}`);
  });
}
