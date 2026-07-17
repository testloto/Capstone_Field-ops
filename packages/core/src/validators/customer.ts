import { z } from 'zod';

export const CustomerStatusSchema = z.enum(['ACTIVE', 'INACTIVE', 'SUSPENDED']);

export const CustomerSchema = z.object({
  id: z.string().uuid(),
  firstName: z.string().min(1, 'First name is required.').max(100),
  lastName: z.string().min(1, 'Last name is required.').max(100),
  email: z.string().email('Enter a valid email address.').max(320),
  status: CustomerStatusSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const CustomerInputSchema = CustomerSchema.pick({
  firstName: true,
  lastName: true,
  email: true,
  status: true,
});

export const CustomerPageSchema = z.object({
  content: z.array(CustomerSchema),
  totalElements: z.number(),
  totalPages: z.number(),
  number: z.number(),
  size: z.number(),
});
