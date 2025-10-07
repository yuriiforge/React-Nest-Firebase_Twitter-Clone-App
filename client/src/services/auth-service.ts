import { axiosClient } from '@/config/axios-config';
import { auth, googleProvider } from '@/config/firebase-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { LoginSchema } from '@/pages/login/login-schema';
import type { RegisterSchema } from '@/pages/register/register-schema';
import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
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
          throw new Error(
            'Email already in use. Please sign in with that account.'
          );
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
