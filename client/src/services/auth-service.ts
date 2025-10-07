import { axiosClient } from '@/config/axios-config';
import { auth, googleProvider } from '@/config/firebase-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { LoginSchema } from '@/pages/login/login-schema';
import type { RegisterSchema } from '@/pages/register/register-schema';
import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  linkWithCredential,
  RecaptchaVerifier,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
} from 'firebase/auth';

class AuthService {
  constructor() {}

  async register(data: RegisterSchema) {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      const user = userCredential.user;
      const idToken = await user.getIdToken();

      const response = await axiosClient.post(
        API_ROUTES.AUTH,
        { ...data, authMethod: 'email' },
        {
          headers: {
            Authorization: `Bearer ${idToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return {
        id: user.uid,
        firstName: response.data.firstName,
        lastName: response.data.lastName,
        email: response.data.email,
        photoURL: response.data.photoUrl || null,
        authMethod: response.data.authMethod,
      };
    } catch (err: unknown) {
      if (err instanceof FirebaseError) {
        if (err.code === 'auth/email-already-in-use') {
          const currentUser = auth.currentUser;

          if (currentUser) {
            const credential = EmailAuthProvider.credential(
              data.email,
              data.password
            );
            await linkWithCredential(currentUser, credential);

            const idToken = await currentUser.getIdToken();

            const response = await axiosClient.put(
              API_ROUTES.USER_PROFILE,
              { authMethod: ['google', 'email'] },
              {
                headers: {
                  Authorization: `Bearer ${idToken}`,
                  'Content-Type': 'application/json',
                },
              }
            );

            return response;
          } else {
            throw new Error('Email already in use. Please login with Google.');
          }
        }
      }
      throw err;
    }
  }

  async login(data: LoginSchema) {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

    const user = userCredential.user;

    const idToken = await user.getIdToken();

    const response = await axiosClient.post(
      `${API_ROUTES.AUTH}`,
      {},
      {
        headers: { Authorization: `Bearer ${idToken}` },
      }
    );

    return {
      id: user.uid,
      firstName: response.data.firstName,
      lastName: response.data.lastName,
      email: response.data.email,
      photoURL: response.data.photoUrl || null,
      authMethod: response.data.authMethod,
    };
  }

  async loginWithGoogle() {
    const result = await signInWithPopup(auth, googleProvider);

    const user = result.user;
    const idToken = await user.getIdToken();

    const response = await axiosClient.post(
      API_ROUTES.AUTH,
      {
        email: user.email,
        name: user.displayName,
        photoURL: user.photoURL,
        authMethod: 'google',
      },
      {
        headers: {
          Authorization: `Bearer ${idToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      id: user.uid,
      firstName: response.data.firstName,
      lastName: response.data.lastName,
      email: response.data.email,
      photoURL: response.data.photoUrl || null,
      authMethod: response.data.authMethod,
    };
  }

  async loginWithPhone(phoneNumber: string, appVerifier: RecaptchaVerifier) {
    const confirmationResult = await signInWithPhoneNumber(
      auth,
      phoneNumber,
      appVerifier
    );
    return confirmationResult;
  }

  async logout() {
    await signOut(auth);
  }
}

export const authService = new AuthService();
