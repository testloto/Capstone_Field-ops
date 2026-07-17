import { z } from 'zod';

export const RoleSchema = z.enum(['admin', 'Client']);

export const UserSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Name is required.'),
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  role: RoleSchema,
});

export const PublicUserSchema = UserSchema.omit({ password: true });

export const SignUpInputSchema = UserSchema.omit({ id: true, role: true });
