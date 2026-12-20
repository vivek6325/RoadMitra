import app from './app.js';
import { env } from './config/env.js';

const server = app.listen(env.port, () => {
  console.log(
    `[RoadMitra API] Running on http://localhost:${env.port} (${env.nodeEnv})`
  );
});

// Gracefully close the HTTP server when terminated
function shutdown(signal) {
  console.log(`[RoadMitra API] Received ${signal}. Shutting down gracefully...`);
  server.close(() => {
    console.log('[RoadMitra API] Server closed.');
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
