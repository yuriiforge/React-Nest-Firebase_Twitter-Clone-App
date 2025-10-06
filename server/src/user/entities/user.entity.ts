export interface User {
  id: string;
  email: string;
  name: string;
  surname: string;
  photoURL?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface FirebaseUser {
  uid: string;
  email?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
}
