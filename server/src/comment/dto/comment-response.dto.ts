import { Expose, Type } from 'class-transformer';

export class CommentResponseDto {
  @Expose()
  id: string;

  @Expose()
  userId: string;

  @Expose()
  postId: string;

  @Expose()
  parentId: string;

  @Expose()
  text: string;

  @Expose()
  @Type(() => Date)
  updatedAt: Date;
}
