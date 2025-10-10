import { axiosClient } from '@/config/axios-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { PostCommentWithUser } from '@/types/post-comment';
import FirebaseAuthService from './firebase-auth-service';

class CommentsService {
  constructor() {}

  async getCommentsForPost(postId: string): Promise<PostCommentWithUser[]> {
    const response = await axiosClient.get(API_ROUTES.POST_COMMENTS(postId));

    return response.data;
  }

  async createComment(
    postId: string,
    data: { text: string; parentId?: string }
  ) {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.post(
      API_ROUTES.POST_COMMENTS(postId),
      data,
      {
        headers: {
          Authorization: `Bearer ${idToken}`,
          'Content-type': 'application/json',
        },
      }
    );

    return response.data;
  }

  async updateComment(commentId: string, data: { text: string }) {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.patch(
      API_ROUTES.COMMENT_ID(commentId),
      data,
      {
        headers: {
          Authorization: `Bearer ${idToken}`,
          'Content-type': 'application/json',
        },
      }
    );

    return response.data;
  }

  async deleteComment(commentId: string) {
    const idToken = await FirebaseAuthService.getIdToken();

    await axiosClient.delete(API_ROUTES.COMMENT_ID(commentId), {
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-type': 'application/json',
      },
    });
  }
}

export const commentsService = new CommentsService();
