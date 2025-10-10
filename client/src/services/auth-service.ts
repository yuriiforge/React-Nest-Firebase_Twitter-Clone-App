import { axiosClient } from '@/config/axios-config';
import { auth, googleProvider } from '@/config/firebase-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { LoginSchema } from '@/lib/schemas/login-schema';
import type { RegisterSchema } from '@/lib/schemas/register-schema';
import { FirebaseAuthErrors } from '@/types/firebase-auth-errors';
import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';

type RegisterJsonPayload = {
  email: string;
  password: string;
  name: string;
  authMethod: 'email';
  photoURL?: string | null;
};

type RegisterFormDataPayload = FormData;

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

      await sendEmailVerification(user);

      const idToken = await user.getIdToken();

      let payload: RegisterJsonPayload | RegisterFormDataPayload;
      const headers: Record<string, string> = {
        Authorization: `Bearer ${idToken}`,
      };

      if (data.avatar instanceof File) {
        const formData = new FormData();
        formData.append('email', data.email);
        formData.append('name', data.name);
        formData.append('authMethod', 'email');
        formData.append('photo', data.avatar);

        payload = formData;
        headers['Content-Type'] = 'multipart/form-data';
      } else {
        payload = { ...data, authMethod: 'email' };
        headers['Content-Type'] = 'application/json';
      }

      const response = await axiosClient.post(API_ROUTES.AUTH, payload, {
        headers,
      });

      return {
        ...response.data,
        emailVerified: user.emailVerified,
      };
    } catch (err: unknown) {
      this.handleAuthError(err);
    }
  }

  async login(data: LoginSchema) {
    try {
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
        ...response.data,
        emailVerified: user.emailVerified,
      };
    } catch (err) {
      this.handleAuthError(err);
    }
  }

  async loginWithGoogle() {
    try {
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
        ...response.data,
        emailVerified: user.emailVerified,
      };
    } catch (err) {
      this.handleAuthError(err);
    }
  }

  async logout() {
    await signOut(auth);
  }

  private handleAuthError(err: unknown): never {
    if (err instanceof FirebaseError) {
      switch (err.code) {
        case FirebaseAuthErrors.EmailAlreadyInUse:
          throw new Error('This email is already in use. Please log in.');
        case FirebaseAuthErrors.WrongPassword:
          throw new Error('Incorrect password. Please try again.');
        case FirebaseAuthErrors.UserNotFound:
          throw new Error('No account found with this email. Please register.');
        default:
          throw new Error(
            'An authentication error occurred. Please try again.'
          );
      }
    }
    throw err;
  }
}

export const authService = new AuthService();
