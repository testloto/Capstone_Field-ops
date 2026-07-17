import type { z } from 'zod';
import type {
  RoleSchema,
  UserSchema,
  PublicUserSchema,
  SignUpInputSchema,
} from '../validators/user.js';

export type Role = z.infer<typeof RoleSchema>;
export type User = z.infer<typeof UserSchema>;
export type PublicUser = z.infer<typeof PublicUserSchema>;
export type SignUpInput = z.infer<typeof SignUpInputSchema>;
