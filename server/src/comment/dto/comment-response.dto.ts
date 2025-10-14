import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CommentResponseDto {
  @ApiProperty({
    description: 'Unique identifier of the comment',
    example: 'cmt_123abc',
  })
  @Expose()
  id: string;

  @ApiProperty({
    description: 'ID of the user who created the comment',
    example: 'user_456def',
  })
  @Expose()
  userId: string;

  @ApiProperty({
    description: 'ID of the post this comment belongs to',
    example: 'post_789ghi',
  })
  @Expose()
  postId: string;

  @ApiProperty({
    description: 'Parent comment ID if this is a reply',
    nullable: true,
    example: null,
  })
  @Expose()
  parentId: string | null;

  @ApiProperty({
    description: 'Text content of the comment',
    example: 'This is a comment.',
  })
  @Expose()
  text: string;

  @ApiProperty({
    description: 'Last updated timestamp of the comment',
    type: String,
    format: 'date-time',
    example: '2025-10-14T12:34:56.000Z',
  })
  @Expose()
  @Type(() => Date)
  updatedAt: Date;
}
