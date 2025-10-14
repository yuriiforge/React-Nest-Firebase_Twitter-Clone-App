import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ description: 'Text content of the comment' })
  @IsString()
  text: string;

  @ApiProperty({
    description: 'Optional ID of the parent comment',
    required: false,
  })
  @IsOptional()
  @IsString()
  parentId?: string;
}
