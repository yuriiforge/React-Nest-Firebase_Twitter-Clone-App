import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { AuthMethods } from '../../auth/types/auth-methods';

export class UserResponseDto {
  @ApiProperty({ example: '123abc', description: 'Unique ID of the user' })
  @Expose()
  id: string;

  @ApiProperty({ example: 'John', description: 'First name of the user' })
  @Expose()
  firstName: string;

  @ApiProperty({ example: 'Doe', description: 'Last name of the user' })
  @Expose()
  lastName: string;

  @ApiProperty({ example: 'john.doe@example.com', description: 'User email' })
  @Expose()
  email: string;

  @ApiProperty({
    example: '/default-avatar.png',
    description: 'User avatar URL',
    required: false,
  })
  @Expose()
  photoURL?: string | null;

  @ApiProperty({
    example: ['email'],
    description: 'Authentication methods used by the user',
  })
  @Expose()
  authMethod: AuthMethods[];
}
