import { API_ROUTES } from '@/lib/constants/api-routes';
import FirebaseAuthService from './firebase-auth-service';
import { axiosClient } from '@/config/axios-config';

class InteractionsService {
  constructor() {}

  private async getAuthHeaders() {
    const idToken = await FirebaseAuthService.getIdToken();
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    };
  }

  async likePost(postId: string) {
    const headers = await this.getAuthHeaders();

    await axiosClient.post(
      API_ROUTES.POST_WITH_ID_LIKE(postId),
      {},
      {
        headers,
      }
    );
  }

  async dislikePost(postId: string) {
    const headers = await this.getAuthHeaders();

    await axiosClient.post(
      API_ROUTES.POST_WITH_ID_DISLIKE(postId),
      {},
      {
        headers,
      }
    );
  }
}

export const interactionsService = new InteractionsService();
