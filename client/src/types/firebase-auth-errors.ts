export const FirebaseAuthErrors = {
  WrongPassword: 'auth/wrong-password',
  WeakPassword: 'auth/weak-password',
  RequiresRecentLogin: 'auth/requires-recent-login',
  EmailAlreadyInUse: 'auth/email-already-in-use',
  UserNotFound: 'auth/user-not-found',
  InvalidEmail: 'auth/invalid-email',
  TooManyRequests: 'auth/too-many-requests',
} as const;
