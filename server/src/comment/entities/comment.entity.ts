import { Timestamp } from 'firebase-admin/firestore';

export class Comment {
  id: string;

  userId: string;
  postId: string;

  parentId?: string | null;

  text: string;

  createdAt: Timestamp;
  updatedAt: Timestamp;
}
