import { AppError } from '../utils/AppError.js';

/**
 * Handles requests that do not match any registered Express route.
 */
export function notFoundHandler(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404, 'ROUTE_NOT_FOUND'));
}
