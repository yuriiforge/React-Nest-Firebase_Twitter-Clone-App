import z from 'zod';

export const registerSchema = z
  .object({
    username: z.string().min(2, 'Username must be at least 2 characters'),
    email: z.email('Enter a valid email'),
    avatar: z.instanceof(File).optional(),
    password: z.string().min(8, 'Password must be at least 6 characters'),
    confirmPassword: z
      .string()
      .min(8, 'Confirm password must be at least 8 characters'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });
export type RegisterSchema = z.infer<typeof registerSchema>;
