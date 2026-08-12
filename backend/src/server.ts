// Server entry point.
//
// This file starts the Express server.
// Run with: npm run dev

import app from '@/app';
import { env } from '@/config/env';

const server = app.listen(env.port, () => {
  console.log('═══════════════════════════════════════════');
  console.log('  Keepsake Backend — Digital Legacy API');
  console.log('═══════════════════════════════════════════');
  console.log(`  Server:  http://localhost:${env.port}`);
  console.log(`  Health:  http://localhost:${env.port}/api/health`);
  console.log(`  Client:  ${env.clientUrl}`);
  console.log('═══════════════════════════════════════════');
});

// Handle shutdown gracefully
process.on('SIGTERM', () => {
  console.log('\nSIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\nSIGINT received. Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});
