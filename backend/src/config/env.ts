// Environment configuration.
//
// This file loads variables from the .env file and makes them
// available everywhere in the app through a single "env" object.
// This way you never call process.env directly in other files.

import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// Load the .env file from the backend directory.
// override: true means our .env values take priority over system env vars.
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '..', '..', '.env'), override: true });

// Read environment variables (from our .env, not the system)
const port = process.env.PORT || '5000';
const databaseUrl = process.env.DATABASE_URL || '';
const jwtSecret = process.env.JWT_SECRET || '';
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

// Warn if required variables are missing (but don't crash —
// the health check should work even without a database)
if (!databaseUrl) {
  console.warn('⚠️  DATABASE_URL is not set. Database features will not work.');
}
if (!jwtSecret) {
  console.warn('⚠️  JWT_SECRET is not set. Authentication will not work.');
}

export const env = {
  port: parseInt(port, 10),
  databaseUrl,
  jwtSecret,
  clientUrl,
} as const;
