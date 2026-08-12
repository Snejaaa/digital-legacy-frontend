// Not found middleware.
//
// Runs when no route matched the request.
// Responds with a clean 404 JSON instead of Express's default HTML.

import type { Request, Response, NextFunction } from 'express';

export function notFoundHandler(_req: Request, res: Response, _next: NextFunction) {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: 'The requested resource does not exist.',
  });
}
