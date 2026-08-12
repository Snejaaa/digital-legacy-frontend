// Health check routes.
//
// Maps HTTP methods + paths to controller functions.
// For now there is only one: GET /api/health

import { Router } from 'express';
import { getHealth } from '@/controllers/healthController';

const router = Router();

// GET /api/health — check if the server is running
router.get('/', getHealth);

export default router;
