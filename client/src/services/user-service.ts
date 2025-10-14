import { axiosClient } from '@/config/axios-config';
import { auth, storage } from '@/config/firebase-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import { FirebaseAuthErrors } from '@/types/firebase-auth-errors';
import type { UpdateUser } from '@/types/update-user';
import type { User } from '@/types/user';
import { FirebaseError } from 'firebase/app';
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  sendPasswordResetEmail,
  updatePassword,
} from 'firebase/auth';
import FirebaseAuthService from './firebase-auth-service';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

class UserService {
  private async getAuthHeaders(contentType: string = 'application/json') {
    const idToken = await FirebaseAuthService.getIdToken();
    return {
      'Content-Type': contentType,
      Authorization: `Bearer ${idToken}`,
    };
  }

  async getUserInfo(): Promise<User> {
    const headers = await this.getAuthHeaders();

    const response = await axiosClient.get(API_ROUTES.MY_PROFILE, {
      headers,
    });

    return response.data;
  }

  async getUserById(userId: string): Promise<User> {
    const headers = await this.getAuthHeaders();

    const response = await axiosClient.get(API_ROUTES.USER_PROFILE(userId), {
      headers,
    });

    return response.data;
  }

  async updateProfile(data: Partial<UpdateUser>): Promise<User> {
    const user = auth.currentUser;
    if (!user) throw new Error('User not logged in');

    const idToken = await user.getIdToken();

    let photoURL: string | undefined;

    if (data.photo instanceof File) {
      const storageRef = ref(storage, `users/${user.uid}/${data.photo.name}`);
      await uploadBytes(storageRef, data.photo);
      photoURL = await getDownloadURL(storageRef);
    }

    const payload: Partial<UpdateUser> = {
      firstName: data.firstName,
      lastName: data.lastName,
      photo: photoURL,
    };

    const response = await axiosClient.put(API_ROUTES.MY_PROFILE, payload, {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
    });

    return {
      ...response.data,
      emailVerified: user.emailVerified,
    };
  }

  async deleteProfile() {
    const user = auth.currentUser;
    if (!user) throw new Error('User not logged in');

    const idToken = await user.getIdToken();

    const response = await axiosClient.delete(API_ROUTES.MY_PROFILE, {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'multipart/form-data',
      },
    });

    await user.delete();

    return response.data;
  }

  async changePassword(data: { currentPassword: string; newPassword: string }) {
    const user = auth.currentUser;

    if (!user || !user.email) {
      throw new Error('No authenticated user');
    }

    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        data.currentPassword
      );

      await reauthenticateWithCredential(user, credential);

      await updatePassword(user, data.newPassword);

      return { success: true };
    } catch (error: unknown) {
      this.handleAuthError(error);
    }
  }

  async resetPassword(email: string) {
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err) {
      this.handleAuthError(err);
    }
  }

  private handleAuthError(err: unknown): never {
    if (err instanceof FirebaseError) {
      switch (err.code) {
        case FirebaseAuthErrors.WeakPassword:
          throw new Error('Password is too weak');
        case FirebaseAuthErrors.WrongPassword:
          throw new Error('Incorrect password. Please try again.');
        case FirebaseAuthErrors.RequiresRecentLogin:
          throw new Error('Please log in again before changing your password');
        case FirebaseAuthErrors.UserNotFound:
          throw new Error('No account found with this email. Please register.');
        case FirebaseAuthErrors.TooManyRequests:
          throw new Error('Too many requests. Please try again later.');
        default:
          throw new Error(err.message || 'Authentication error');
      }
    }
    if (err instanceof Error) throw err;

    throw new Error('Unexpected error occurred.');
  }
}

export const userService = new UserService();
