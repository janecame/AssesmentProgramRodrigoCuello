import { z } from 'zod';

export const userUpdateSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(50),
  lastName: z.string().trim().min(1, 'Last name is required').max(50),
  email: z.string().trim().min(1, 'Email is required').email('Invalid email'),
});

export const addressInputSchema = z.object({
  street: z.string().trim().min(1, 'Street is required').max(120),
  city: z.string().trim().min(1, 'City is required').max(60),
  state: z.string().trim().min(1, 'State is required').max(40),
  zipCode: z
    .string()
    .trim()
    .min(1, 'Zip code is required')
    .regex(/^\d{5}(-\d{4})?$/, 'Use 12345 or 12345-6789'),
});

export type UserUpdateValues = z.infer<typeof userUpdateSchema>;
export type AddressInputValues = z.infer<typeof addressInputSchema>;
