import { axiosClient } from '@/config/axios-config';
import { auth } from '@/config/firebase-config';
import { API_ROUTES } from '@/lib/constants/api-routes';

class UserService {
  async updateProfile(data: { username?: string; photo?: File | null }) {
    const user = auth.currentUser;
    if (!user) throw new Error('User not logged in');

    const idToken = await user.getIdToken();

    const formData = new FormData();
    if (data.username) formData.append('username', data.username);
    if (data.photo) formData.append('photo', data.photo);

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
