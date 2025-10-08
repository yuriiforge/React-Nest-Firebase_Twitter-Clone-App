import z from 'zod';

export const addPostSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').max(50),
  description: z
    .string()
    .min(25, 'Description must be at least 25 characters')
    .max(100),
  photo: z.file(),
});

export type AddPostSchema = z.infer<typeof addPostSchema>;
