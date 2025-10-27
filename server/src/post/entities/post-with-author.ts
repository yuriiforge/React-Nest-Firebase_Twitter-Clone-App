import { Post } from './post';

export type PostWithAuthor = Omit<Post, 'updatedAt' | 'createdAt'> & {
  updatedAt: Date;
  author: string;
  avatar: string;
};
