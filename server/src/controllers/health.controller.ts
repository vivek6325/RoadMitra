import type { Request, Response } from 'express';
import { env } from '../config/env';

/**
 * Returns the operational health status of the RoadMitra API.
 */
export function getHealth(_req: Request, res: Response): void {
  res.status(200).json({
    success: true,
    message: 'RoadMitra API is running',
    environment: env.nodeEnv,
  });
}
