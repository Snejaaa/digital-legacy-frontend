// Express application setup.
//
// This file creates and configures the Express app but does NOT
// start the server. Starting the server happens in server.ts.
// This separation makes the app easier to test later.

import express from 'express';
import cors from 'cors';
import { env } from '@/config/env';
import healthRoutes from '@/routes/healthRoutes';
import { notFoundHandler } from '@/middleware/notFoundHandler';
import { errorHandler } from '@/middleware/errorHandler';

const app = express();

// --- Middleware ---

// CORS — allows the frontend (running on a different port) to call this API
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  }),
);

// JSON body parsing — lets us read JSON in request bodies
app.use(express.json());

// URL-encoded body parsing — for form data
app.use(express.urlencoded({ extended: true }));

// --- Routes ---

// All API routes are prefixed with /api
app.use('/api/health', healthRoutes);

// --- Error handling (must be after all routes) ---

// 404 — no route matched
app.use(notFoundHandler);

// 500 — any unhandled error
app.use(errorHandler);

export default app;
