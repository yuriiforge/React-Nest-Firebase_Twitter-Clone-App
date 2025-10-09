import { API_ROUTES } from '@/lib/constants/api-routes';
import FirebaseAuthService from './firebase-auth-service';
import { axiosClient } from '@/config/axios-config';

class InteractionsService {
  constructor() {}

  async likePost(postId: string) {
    const idToken = await FirebaseAuthService.getIdToken();

    await axiosClient.post(
      API_ROUTES.POST_WITH_ID_LIKE(postId),
      {},
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
      }
    );
  }

  async dislikePost(postId: string) {
    const idToken = await FirebaseAuthService.getIdToken();

    await axiosClient.post(
      API_ROUTES.POST_WITH_ID_DISLIKE(postId),
      {},
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
      }
    );
  }
}

export const interactionsService = new InteractionsService();
