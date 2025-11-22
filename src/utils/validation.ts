import { z } from 'zod';

export const userSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  phone: z.string().min(1, 'Phone is required'),
  companyName: z.string().min(1, 'Company name is required'),
});

export type UserFormSchema = z.infer<typeof userSchema>;

