import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '../utils/constants';
import type { ApiErrorPayload } from '../types/api';

export class ApiClientError extends Error {
  public readonly status?: number;
  public readonly code: string;

  constructor(message: string, code = 'NETWORK_ERROR', status?: number) {
    super(message);
    this.name = 'ApiClientError';
    this.code = code;
    this.status = status;
  }
}

/**
 * Lightweight, reusable HTTP GET helper built on the native Fetch API.
 * Adds timeout protection via AbortController and normalizes error messages.
 */
export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort();
  signal?.addEventListener('abort', onExternalAbort);

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_BASE_URL}${normalizedPath}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      credentials: 'include',
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as T | ApiErrorPayload | null;

    if (!response.ok) {
      const errorPayload = data as ApiErrorPayload | null;
      throw new ApiClientError(
        errorPayload?.error?.message || `Request failed with status ${response.status}`,
        errorPayload?.error?.code || 'HTTP_ERROR',
        response.status
      );
    }

    if (data === null) {
      throw new ApiClientError('Server returned an empty or invalid JSON response.', 'INVALID_JSON', response.status);
    }

    return data as T;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiClientError(
        'Request timed out. Verify that the backend server is running.',
        'TIMEOUT'
      );
    }

    throw new ApiClientError(
      'Unable to reach the RoadMitra API server. Make sure the backend is running.',
      'NETWORK_ERROR'
    );
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onExternalAbort);
  }
}
