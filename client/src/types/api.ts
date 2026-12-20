export interface HealthCheckResponse {
  success: boolean;
  message: string;
  environment: string;
}

export interface ApiErrorPayload {
  success: false;
  error: {
    code: string;
    message: string;
  };
}
