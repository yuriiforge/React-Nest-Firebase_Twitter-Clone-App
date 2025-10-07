import type { AuthMethods } from './auth-methods';

export interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  photoURL?: string | null;
  authMethod: AuthMethods;
  emailVerified: boolean;
}
