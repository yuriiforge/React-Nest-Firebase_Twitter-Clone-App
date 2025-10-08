import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({
    example: 'How did I achieve such success ?',
    description: 'The title of the post',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: 'This is the detailed description of my success...',
    description: 'The description/content of the post',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: 'https://example.com/photo.jpg',
    description: 'Optional photo URL for the post',
    required: false,
  })
  @IsOptional()
  @IsString()
  photo?: Express.Multer.File;
}
