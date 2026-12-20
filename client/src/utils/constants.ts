/**
 * Reads the backend API base URL from Vite environment variables.
 * Trailing slashes are stripped so endpoint paths join cleanly.
 */
const rawBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const API_BASE_URL = (rawBaseUrl || 'http://localhost:5000/api').replace(/\/+$/, '');

export const REQUEST_TIMEOUT_MS = 8000;
