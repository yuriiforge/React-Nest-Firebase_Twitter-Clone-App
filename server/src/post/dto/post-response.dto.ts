import { Expose } from 'class-transformer';
import { Timestamp } from 'firebase-admin/firestore';

export class PostResponseDto {
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  description: string;

  @Expose()
  photoUrl?: string;

  @Expose()
  updatedAt: Date;

  @Expose()
  author: string;

  @Expose()
  avatar: string;

  @Expose()
  likes: number;

  @Expose()
  dislikes: number;

  @Expose()
  comments: number;
}
