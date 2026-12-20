import { apiGet } from './api';
import type { HealthCheckResponse } from '../types/api';

/**
 * Calls GET /api/health to verify backend connectivity.
 */
export async function fetchApiHealth(signal?: AbortSignal): Promise<HealthCheckResponse> {
  return apiGet<HealthCheckResponse>('/health', signal);
}
