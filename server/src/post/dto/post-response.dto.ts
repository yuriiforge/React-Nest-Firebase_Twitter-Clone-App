import { Expose, Type } from 'class-transformer';

export class PostResponseDto {
  @Expose()
  id: string;

  @Expose()
  userId: string;

  @Expose()
  title: string;

  @Expose()
  description: string;

  @Expose()
  photoUrl?: string;

  @Expose()
  @Type(() => Date)
  updatedAt: Date;

  @Expose()
  likes: number;

  @Expose()
  dislikes: number;

  @Expose()
  comments: number;

  @Expose()
  likedBy: string[];

  @Expose()
  dislikedBy: string[];
}
