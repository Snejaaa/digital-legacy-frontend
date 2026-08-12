// Prisma client singleton.
//
// This creates a single Prisma instance and reuses it across the app.
// In development, Prismat can create too many connections if we
// keep making new instances, so we store one on the global object.

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
