import { axiosClient } from '@/config/axios-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { PostCommentWithUser } from '@/types/post-comment';
import FirebaseAuthService from './firebase-auth-service';

class CommentsService {
  constructor() {}

  private async getAuthHeaders() {
    const idToken = await FirebaseAuthService.getIdToken();
    return {
      Authorization: `Bearer ${idToken}`,
      'Content-type': 'application/json',
    };
  }

  async getCommentsForPost(postId: string): Promise<PostCommentWithUser[]> {
    const response = await axiosClient.get(API_ROUTES.POST_COMMENTS(postId));

    return response.data;
  }

  async createComment(
    postId: string,
    data: { text: string; parentId?: string }
  ) {
    const headers = await this.getAuthHeaders();

    const response = await axiosClient.post(
      API_ROUTES.POST_COMMENTS(postId),
      data,
      { headers }
    );

    return response.data;
  }

  async updateComment(commentId: string, data: { text: string }) {
    const headers = await this.getAuthHeaders();

    const response = await axiosClient.patch(
      API_ROUTES.COMMENT_ID(commentId),
      data,
      { headers }
    );

    return response.data;
  }

  async deleteComment(commentId: string) {
    const headers = await this.getAuthHeaders();

    await axiosClient.delete(API_ROUTES.COMMENT_ID(commentId), {
      headers,
    });
  }
}

export const commentsService = new CommentsService();
