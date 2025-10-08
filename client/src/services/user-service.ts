import { axiosClient } from '@/config/axios-config';
import { auth } from '@/config/firebase-config';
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

class UserService {
  async getUserInfo(): Promise<User> {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.get(API_ROUTES.MY_PROFILE, {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }

  async getUserById(userId: string): Promise<User> {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.get(API_ROUTES.USER_PROFILE(userId), {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }

  async updateProfile(data: Partial<UpdateUser>): Promise<User> {
    const user = auth.currentUser;
    if (!user) throw new Error('User not logged in');

    const idToken = await user.getIdToken();

    const formData = new FormData();

    if (data.firstName) {
      formData.append('firstName', data.firstName);
    }

    if (data.lastName) {
      formData.append('lastName', data.lastName);
    }

    if (data.photo instanceof File) {
      formData.append('photo', data.photo, data.photo.name);
    }

    const response = await axiosClient.put(API_ROUTES.MY_PROFILE, formData, {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'multipart/form-data',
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
      console.error('Error changing password:', error);

      if (error instanceof FirebaseError) {
        const err = error as { code: string; message?: string };

        if (err.code === FirebaseAuthErrors.WrongPassword) {
          throw new Error('Incorrect current password');
        }

        if (err.code === FirebaseAuthErrors.WeakPassword) {
          throw new Error('Password is too weak');
        }

        if (err.code === FirebaseAuthErrors.RequiresRecentLogin) {
          throw new Error('Please log in again before changing your password');
        }

        throw new Error(err.message || 'Failed to change password');
      }

      throw new Error('Unexpected error while changing password');
    }
  }

  async resetPassword(email: string) {
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err) {
      console.error('Failed to send password reset email', err);

      let message = 'Failed to send password reset email';
      if (err instanceof Error) message = err.message;

      throw new Error(message);
    }
  }
}

export const userService = new UserService();
