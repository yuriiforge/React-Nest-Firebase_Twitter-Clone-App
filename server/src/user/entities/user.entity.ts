import { AuthMethods } from '../../auth/types/auth-methods';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  photoURL?: string | null;
  authMethod: AuthMethods[];
  createdAt: Date;
  updatedAt: Date;
}
