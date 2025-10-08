import { Timestamp } from 'firebase-admin/firestore';

export interface PostWithAuthor {
  id: string;
  title: string;
  description: string;
  likes: number;
  dislikes: number;
  comments: number;
  updatedAt: Timestamp | Date;

  author: string;
  avatar: string;
}
