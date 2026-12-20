import { env } from '../config/env.js';

/**
 * Returns the operational health status of the RoadMitra API.
 */
export function getHealth(_req, res) {
  res.status(200).json({
    success: true,
    message: 'RoadMitra API is running',
    environment: env.nodeEnv,
  });
}
