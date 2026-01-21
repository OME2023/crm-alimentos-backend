import app from './app';
import { env } from './config/env';

const server = app.listen(env.port, () => {
  console.log('====================================');
  console.log(`🚀 ${env.appName}`);
  console.log(`🌍 Environment: ${env.nodeEnv}`);
  console.log(`📡 Listening on port ${env.port}`);
  console.log('====================================');
});

/* Graceful shutdown */
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM received. Shutting down...');
  server.close(() => {
    process.exit(0);
  });
});
