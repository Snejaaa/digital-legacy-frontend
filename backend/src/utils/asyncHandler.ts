// Async handler wrapper.
//
// Express does not catch errors inside async functions automatically.
// This helper wraps an async route handler so errors are passed to
// the error-handling middleware instead of crashing the server.
//
// Usage in a route:
//   router.get('/', asyncHandler(controller.getAll))
//
// Without this, you would need try/catch in every controller.

import type { Request, Response, NextFunction, RequestHandler } from 'express';

export const asyncHandler =
  (fn: RequestHandler): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
