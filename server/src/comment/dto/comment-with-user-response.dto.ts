import { Expose } from 'class-transformer';
import { UserResponseDto } from '../../user/dto/user-response.dto';
import { CommentResponseDto } from './comment-response.dto';

export class CommentWithUserResponseDto extends CommentResponseDto {
  @Expose()
  user: UserResponseDto;
}
