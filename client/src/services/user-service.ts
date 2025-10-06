import { axiosClient } from '@/config/axios-config';
import { auth } from '@/config/firebase-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { UpdateUser } from '@/types/update-user';
import type { User } from '@/types/user';

class UserService {
  async getUserInfo(): Promise<User> {
    const user = auth.currentUser;
    if (!user) throw new Error('User not logged in');

    const idToken = await user.getIdToken();

    const response = await axiosClient.get(API_ROUTES.USER_PROFILE, {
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

    const response = await axiosClient.put(API_ROUTES.USER_PROFILE, formData, {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'multipart/form-data',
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

  async deleteProfile() {
    const user = auth.currentUser;
    if (!user) throw new Error('User not logged in');

    const idToken = await user.getIdToken();

    const response = await axiosClient.delete(API_ROUTES.USER_PROFILE, {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }
}

export const userService = new UserService();
