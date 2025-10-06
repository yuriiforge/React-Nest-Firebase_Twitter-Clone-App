export interface User {
  id: string;
  email: string;
  name: string;
  surname: string;
  photoURL?: string | null;
  createdAt: Date;
  updatedAt: Date;
}
