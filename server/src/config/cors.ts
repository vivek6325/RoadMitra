import type { CorsOptions } from 'cors';
import { env } from './env';

/**
 * Allows browser requests from the configured frontend origin only.
 * Requests without an Origin header (e.g., Postman, curl, server-to-server)
 * are allowed so API testing continues to work smoothly.
 */
const allowedOrigins = env.clientUrl
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error(`Origin ${origin} is not allowed by CORS`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
