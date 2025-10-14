import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { PostResponseDto } from './post-response.dto';

export class PostWithAuthorResponseDto extends PostResponseDto {
  @ApiProperty({
    example: 'John Doe',
    description: 'Full name of the post author',
  })
  @Expose()
  author: string;

  @ApiProperty({
    example: '/default-avatar.png',
    description: 'URL of the author avatar',
  })
  @Expose()
  avatar: string;
}
