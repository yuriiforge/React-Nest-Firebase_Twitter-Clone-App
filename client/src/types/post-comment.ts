import type { User } from './user';

export interface PostCommentWithUser {
  id: string;
  userId: string;
  postId: string;
  parentId: string;

  text: string;

  user: Pick<User, 'id' | 'firstName' | 'lastName' | 'photoURL'>;

  updatedAt: Date;
}
