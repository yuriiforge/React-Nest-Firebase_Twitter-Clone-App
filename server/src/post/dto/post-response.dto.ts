import { Expose, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PostResponseDto {
  @ApiProperty({ example: '123', description: 'Unique identifier of the post' })
  @Expose()
  id: string;

  @ApiProperty({
    example: '456',
    description: 'ID of the user who created the post',
  })
  @Expose()
  userId: string;

  @ApiProperty({ example: 'My Awesome Post', description: 'Title of the post' })
  @Expose()
  title: string;

  @ApiProperty({
    example: 'This is a detailed description...',
    description: 'Content of the post',
  })
  @Expose()
  description: string;

  @ApiPropertyOptional({
    example: 'https://example.com/photo.jpg',
    description: 'Optional photo URL',
  })
  @Expose()
  photoUrl?: string;

  @ApiProperty({
    example: '2025-10-14T14:00:00.000Z',
    description: 'Last update timestamp',
  })
  @Expose()
  @Type(() => Date)
  updatedAt: Date;

  @ApiProperty({ example: 12, description: 'Number of likes on the post' })
  @Expose()
  likes: number;

  @ApiProperty({ example: 3, description: 'Number of dislikes on the post' })
  @Expose()
  dislikes: number;

  @ApiProperty({ example: 5, description: 'Number of comments on the post' })
  @Expose()
  comments: number;

  @ApiProperty({
    example: ['user1', 'user2'],
    description: 'Array of user IDs who liked the post',
  })
  @Expose()
  likedBy: string[];

  @ApiProperty({
    example: ['user3'],
    description: 'Array of user IDs who disliked the post',
  })
  @Expose()
  dislikedBy: string[];
}
