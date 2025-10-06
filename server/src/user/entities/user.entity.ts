export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  photoURL?: string | null;
  createdAt: Date;
  updatedAt: Date;
}
