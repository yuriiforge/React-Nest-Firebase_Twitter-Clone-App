import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsOptional, IsString } from 'class-validator';
import { type AuthMethods } from '../../auth/types/auth-methods';

export class CreateUserDto {
  @ApiProperty({ example: 'john@doe.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'https://www.google.com/photo1', required: false })
  @IsOptional()
  @IsString()
  photo?: string | File;

  @ApiProperty({ example: 'email' })
  @IsString()
  authMethod: AuthMethods;
}
