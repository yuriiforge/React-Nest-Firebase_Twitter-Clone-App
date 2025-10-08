import { Expose } from 'class-transformer';
import { PostResponseDto } from './post-response.dto';

export class PostWithAuthorResponseDto extends PostResponseDto {
  @Expose()
  author: string;

  @Expose()
  avatar: string;
}
