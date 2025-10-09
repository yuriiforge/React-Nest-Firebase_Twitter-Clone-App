import { axiosClient } from '@/config/axios-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { AddPostSchema } from '@/lib/schemas/add-post-schema';
import FirebaseAuthService from './firebase-auth-service';
import type { PostWithAuthor } from '@/types/post';

class PostService {
  async createPost(data: AddPostSchema) {
    const idToken = await FirebaseAuthService.getIdToken();

    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);

    if (data.photo) {
      formData.append('photo', data.photo);
    }

    const response = await axiosClient.post(API_ROUTES.POSTS, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${idToken}`,
      },
    });

    return response.data;
  }

  async getMyPosts(): Promise<PostWithAuthor[]> {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.get(API_ROUTES.MY_POSTS, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
    });

    return response.data;
  }

  async getAllPostsWithAuthors(): Promise<PostWithAuthor[]> {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.get(API_ROUTES.POSTS, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
    });

    return response.data;
  }

  async getPostsOfUser(userId: string) {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.get(
      API_ROUTES.USER_PROFILE_WITH_POSTS(userId),
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
      }
    );

    return response.data;
  }

  async getPostWithAuthorById(postId: string) {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.get(
      API_ROUTES.POSTS_WITH_ID_WITH_AUTHOR(postId),
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
      }
    );
    console.log(response.data);
    return response.data;
  }

  async updatePost(postId: string, data: Partial<AddPostSchema>) {
    const idToken = await FirebaseAuthService.getIdToken();

    const formData = new FormData();

    if (data.title) formData.append('title', data.title);
    if (data.description) formData.append('description', data.description);
    if (data.photo) formData.append('photo', data.photo);

    const response = await axiosClient.put(
      API_ROUTES.POSTS_WITH_ID(postId),
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${idToken}`,
        },
      }
    );

    return response.data;
  }

  async deletePost(postId: string) {
    const idToken = await FirebaseAuthService.getIdToken();

    const response = await axiosClient.delete(
      API_ROUTES.POSTS_WITH_ID(postId),
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
      }
    );

    return response.data;
  }
}

export const postService = new PostService();
