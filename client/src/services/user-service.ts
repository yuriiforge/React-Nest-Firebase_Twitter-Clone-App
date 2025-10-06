import { axiosClient } from '@/config/axios-config';
import { auth } from '@/config/firebase-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { UpdateUser } from '@/types/update-user';

class UserService {
  async updateProfile(data: Partial<UpdateUser>) {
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
      username: response.data.username,
      email: user.email || null,
      photoURL: response.data.photoURL || null,
    };
  }
}

export const userService = new UserService();
