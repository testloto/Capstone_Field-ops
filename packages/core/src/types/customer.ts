import type { z } from 'zod';
import type {
  CustomerStatusSchema,
  CustomerSchema,
  CustomerInputSchema,
  CustomerPageSchema,
} from '../validators/customer.js';

export type CustomerStatus = z.infer<typeof CustomerStatusSchema>;
export type Customer = z.infer<typeof CustomerSchema>;
export type CustomerInput = z.infer<typeof CustomerInputSchema>;
export type CustomerPage = z.infer<typeof CustomerPageSchema>;
