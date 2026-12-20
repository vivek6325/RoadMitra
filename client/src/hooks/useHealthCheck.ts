import { useCallback, useEffect, useState } from 'react';
import { fetchApiHealth } from '../services/healthService';
import type { HealthCheckResponse } from '../types/api';

export type HealthStatus = 'loading' | 'connected' | 'error';

interface UseHealthCheckResult {
  status: HealthStatus;
  data: HealthCheckResponse | null;
  errorMessage: string | null;
  lastCheckedAt: Date | null;
  recheck: () => void;
}

/**
 * Manages the lifecycle of the backend health check request (loading, success, error)
 * and supports manual re-testing from the UI.
 */
export function useHealthCheck(): UseHealthCheckResult {
  const [status, setStatus] = useState<HealthStatus>('loading');
  const [data, setData] = useState<HealthCheckResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastCheckedAt, setLastCheckedAt] = useState<Date | null>(null);
  const [attempt, setAttempt] = useState(0);

  const recheck = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    setStatus('loading');
    setErrorMessage(null);

    fetchApiHealth(controller.signal)
      .then((response) => {
        if (!isActive) return;
        setData(response);
        setStatus('connected');
        setLastCheckedAt(new Date());
      })
      .catch((error: unknown) => {
        if (!isActive || controller.signal.aborted) return;
        const message =
          error instanceof Error
            ? error.message
            : 'Unable to connect to the RoadMitra backend.';
        setData(null);
        setErrorMessage(message);
        setStatus('error');
        setLastCheckedAt(new Date());
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [attempt]);

  return { status, data, errorMessage, lastCheckedAt, recheck };
}
