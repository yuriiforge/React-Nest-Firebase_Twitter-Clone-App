import { axiosClient } from '@/config/axios-config';
import { auth, googleProvider } from '@/config/firebase-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { LoginSchema } from '@/pages/login/login-schema';
import type { RegisterSchema } from '@/pages/register/register-schema';
import {
  createUserWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
} from 'firebase/auth';

class AuthService {
  constructor() {}

  async register(data: RegisterSchema) {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

    const user = userCredential.user;
    const idToken = await user.getIdToken();

    const response = await axiosClient.post(API_ROUTES.AUTH, data, {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
    });

    return {
      id: user.uid,
      firstName: response.data.firstName,
      lastName: response.data.lastName,
      email: response.data.email,
      photoURL: response.data.photoUrl || null,
    };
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
