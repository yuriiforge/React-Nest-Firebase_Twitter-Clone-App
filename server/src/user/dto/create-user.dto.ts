import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'john@doe.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  username: string;

  @ApiProperty({ example: 'https://www.google.com/photo1', required: false })
  @IsOptional()
  @IsString()
  photoURL?: string;
}
