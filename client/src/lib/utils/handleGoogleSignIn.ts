import { auth, googleProvider } from '@/config/firebase-config';
import { signInWithPopup } from 'firebase/auth';
import { getErrorMessage } from './getErrorMessage';

export const handleGoogleSignIn = async () => {
  try {
    const userCred = await signInWithPopup(auth, googleProvider);

    console.log(userCred.providerId);
  } catch (error: unknown) {
    getErrorMessage(error);
  }
};
