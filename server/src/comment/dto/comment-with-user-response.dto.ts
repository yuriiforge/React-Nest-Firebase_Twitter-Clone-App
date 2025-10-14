import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDto } from '../../user/dto/user-response.dto';
import { CommentResponseDto } from './comment-response.dto';

export class CommentWithUserResponseDto extends CommentResponseDto {
  @ApiProperty({
    description: 'The user who created the comment',
    type: () => UserResponseDto,
  })
  @Expose()
  @Type(() => UserResponseDto)
  user: UserResponseDto;
}
