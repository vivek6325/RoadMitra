import cors from 'cors';
import express, { type Application } from 'express';
import { corsOptions } from './config/cors';
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFound';
import apiRouter from './routes';

/**
 * Builds and configures the Express application instance.
 * Kept separate from server.ts so automated tests can import the app
 * without starting a listening network port.
 */
export function createApp(): Application {
  const app = express();

  app.use(cors(corsOptions));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  app.use('/api', apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export default createApp();
