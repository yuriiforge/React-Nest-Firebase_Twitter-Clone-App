import z from 'zod';

export const postSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').max(50),
  description: z
    .string()
    .min(25, 'Description must be at least 25 characters')
    .max(250),
  photo: z.file().optional(),
});

export type PostSchema = z.infer<typeof postSchema>;
