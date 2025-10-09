export interface FirebaseUser {
  uid: string;
  email: string;
  displayName?: string | null;
  photoURL?: string | null;
}
