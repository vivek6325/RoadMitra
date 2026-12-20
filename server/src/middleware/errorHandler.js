import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

/**
 * Centralized Express error handler.
 * Always returns a predictable JSON structure and hides internal details in production.
 */
export function errorHandler(err, _req, res, _next) {
  const isCorsError = typeof err?.message === 'string' && err.message.includes('not allowed by CORS');
  const statusCode =
    err instanceof AppError ? err.statusCode : isCorsError ? 403 : 500;
  const code =
    err instanceof AppError
      ? err.code
      : isCorsError
        ? 'CORS_FORBIDDEN'
        : 'INTERNAL_ERROR';

  if (statusCode >= 500) {
    console.error('[Server Error]', err);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message:
        statusCode >= 500 && env.nodeEnv === 'production'
          ? 'Internal server error'
          : err?.message || 'Unexpected error',
    },
  });
}
