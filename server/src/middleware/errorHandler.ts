import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';
import { AppError } from '../utils/AppError';

/**
 * Centralized Express error handler.
 * Always returns a predictable JSON structure and hides stack traces in production.
 */
export function errorHandler(
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isCorsError = err.message.includes('not allowed by CORS');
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
      message: statusCode >= 500 && env.nodeEnv === 'production'
        ? 'Internal server error'
        : err.message,
    },
  });
}
