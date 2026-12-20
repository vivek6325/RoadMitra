import dotenv from 'dotenv';

// Load environment variables from server/.env before reading process.env
dotenv.config();

const rawPort = process.env.PORT ?? '5000';
const parsedPort = Number.parseInt(rawPort, 10);

if (Number.isNaN(parsedPort) || parsedPort <= 0 || parsedPort > 65535) {
  throw new Error(`Invalid PORT environment variable: "${rawPort}"`);
}

export const env = Object.freeze({
  port: parsedPort,
  nodeEnv: process.env.NODE_ENV?.trim() || 'development',
  clientUrl: process.env.CLIENT_URL?.trim() || 'http://localhost:5173',
});
