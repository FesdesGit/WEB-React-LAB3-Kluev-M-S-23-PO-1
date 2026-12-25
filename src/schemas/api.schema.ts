import { z } from 'zod';
import { userDraftSchema } from './user.schema';

export const userSchema = userDraftSchema.extend({
  id: z.number().int().positive(),
});

export const usersResponseSchema = z.object({
  users: z.array(userSchema),
  total: z.number().int().nonnegative(),
  skip: z.number().int().nonnegative(),
  limit: z.number().int().positive(),
});