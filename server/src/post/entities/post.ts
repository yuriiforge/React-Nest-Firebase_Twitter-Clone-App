import { Timestamp } from 'firebase-admin/firestore';

export interface Post {
  id: string;
  userId: string;
  title: string;
  description: string;
  photoUrl?: string | null;
  likes?: number;
  dislikes?: number;
  comments: number;

  createdAt: Timestamp;
  updatedAt: Timestamp;
}
