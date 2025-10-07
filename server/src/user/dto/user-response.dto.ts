import { Expose } from 'class-transformer';
import { AuthMethods } from '../../auth/types/auth-methods';

export class UserResponseDto {
  @Expose()
  id: string;

  @Expose()
  firstName: string;

  @Expose()
  lastName: string;

  @Expose()
  email: string;

  @Expose()
  photoURL?: string | null;

  @Expose()
  authMethod: AuthMethods[];
}
