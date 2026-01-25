import { z } from 'zod';
import { t } from '@/i18n';

// Schema for the main User resource, based on the API response
export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.string().email(),
  email_verified_at: z.string().datetime().nullable(),
  created_at: z.string().datetime().nullable(),
  updated_at: z.string().datetime().nullable(),
  // 'avatar' is included as an optional field based on the mock user in the store
  avatar: z.string().optional(),
});

// Schema for the Login form
export const LoginSchema = z.object({
  email: z.string({ required_error: 'Required' }).email(),
  password: z.string({ required_error: 'Required' }).min(8),
});

// Schema for the Signup form
export const SignupSchema = z.object({
    name: z.string({ required_error: 'Required' }).min(3),
    username: z.string({ required_error: 'Required' }).min(3),
    email: z.string({ required_error: 'Required' }).email(),
    password: z.string({ required_error: 'Required' }).min(8),
    password_confirmation: z.string({ required_error: 'Required' }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: t('zod.custom.password_mismatch'),
    path: ["password_confirmation"], // path of error
  });


// Inferred types
export type User = z.infer<typeof UserSchema>;
export type LoginCredentials = z.infer<typeof LoginSchema>;
export type SignupCredentials = z.infer<typeof SignupSchema>;
