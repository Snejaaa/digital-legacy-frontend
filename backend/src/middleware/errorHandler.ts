// Centralized error-handling middleware.
//
// Every error thrown anywhere in the app ends up here.
// We convert it into a clean JSON response so the frontend
// always gets a consistent error format.
//
// This must be the LAST middleware added to the app (after all routes).

import type { Request, Response, NextFunction } from 'express';
import { ApiError } from '@/utils/ApiError';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  // If it's our custom ApiError, use its status code
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.name,
      message: err.message,
    });
  }

  // For any other unexpected error, return 500
  console.error('Unexpected error:', err);
  return res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: 'Something went wrong on the server.',
  });
}
