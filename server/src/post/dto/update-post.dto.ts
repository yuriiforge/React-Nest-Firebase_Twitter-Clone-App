import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  @ApiPropertyOptional({
    description: 'The title of the post (optional for update)',
    example: 'Updated post title',
  })
  title?: string;

  @ApiPropertyOptional({
    description: 'The description/content of the post (optional)',
    example: 'Updated description...',
  })
  description?: string;

  @ApiPropertyOptional({
    description: 'Optional photo URL for the post',
    example: 'https://example.com/photo.jpg',
  })
  photo?: string;
}
