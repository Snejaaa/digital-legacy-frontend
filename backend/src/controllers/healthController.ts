// Health check controller.
//
// This is the simplest possible controller — it just returns
// a success response. No database access, no authentication.
// Used to verify the server is running.

import type { Request, Response } from 'express';

export function getHealth(_req: Request, res: Response) {
  res.status(200).json({
    status: 'ok',
    message: 'Digital Legacy API is running',
  });
}
