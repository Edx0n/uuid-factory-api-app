import { z } from 'zod';
export const GenerateParams = z.object({
  type: z.enum(['v4', 'v7', 'ulid', 'nanoid', 'cuid2']),
  count: z.coerce.number().int().min(1).max(100).default(1)
});