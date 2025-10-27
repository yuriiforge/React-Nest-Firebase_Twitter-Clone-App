import { axiosClient } from '@/config/axios-config';
import { API_ROUTES } from '@/lib/constants/api-routes';
import type { PostSchema } from '@/lib/schemas/add-post-schema';
import FirebaseAuthService from './firebase-auth-service';
import type { PostWithAuthor, PostWithAuthorResponse } from '@/types/post';
import type { PostSortOptions } from '@/types/post-sort-options';
import { storage } from '@/config/firebase-config';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

class PostService {
  private async getAuthHeaders(contentType: string = 'application/json') {
    const idToken = await FirebaseAuthService.getIdToken();
    return {
      'Content-Type': contentType,
      Authorization: `Bearer ${idToken}`,
    };
  }

  async createPost(data: PostSchema) {
    const headers = await this.getAuthHeaders('application/json');

    let photoURL: string | undefined;

    if (data.photo instanceof File) {
      const storageRef = ref(storage, `posts/${Date.now()}_${data.photo.name}`);
      await uploadBytes(storageRef, data.photo);
      photoURL = await getDownloadURL(storageRef);
    }

    const payload = {
      title: data.title,
      description: data.description,
      photo: photoURL,
    };

    const response = await axiosClient.post(API_ROUTES.POSTS, payload, {
      headers,
    });

    return response.data;
  }

  async getMyPosts(): Promise<PostWithAuthor[]> {
    const headers = await this.getAuthHeaders();

    const response = await axiosClient.get(API_ROUTES.MY_POSTS, {
      headers,
    });

    return response.data;
  }

  async getAllPostsWithAuthors(
    filter?: PostSortOptions,
    page = 1,
    limit = 10
  ): Promise<PostWithAuthor[]> {
    const headers = await this.getAuthHeaders();

    const url = new URL(API_ROUTES.POSTS, import.meta.env.VITE_API_BASE_URL);

    if (filter) {
      url.searchParams.set('sortBy', filter);
    }

    url.searchParams.set('page', page.toString());
    url.searchParams.set('limit', limit.toString());

    const response = await axiosClient.get(url.toString(), { headers });

    return response.data;
  }

  async getPostsOfUser(userId: string) {
    const headers = await this.getAuthHeaders();

    const response = await axiosClient.get(
      API_ROUTES.USER_PROFILE_WITH_POSTS(userId),
      {
        headers,
      }
    );

    return response.data;
  }

  async getPostWithAuthorById(postId: string) {
    const headers = await this.getAuthHeaders();

    const response = await axiosClient.get(
      API_ROUTES.POSTS_WITH_ID_WITH_AUTHOR(postId),
      {
        headers,
      }
    );
    return response.data;
  }

  async updatePost(postId: string, data: Partial<PostSchema>) {
    const headers = await this.getAuthHeaders('application/json');

    let photoURL: string | undefined;

    if (data.photo instanceof File) {
      const storageRef = ref(storage, `posts/${postId}/${data.photo.name}`);
      await uploadBytes(storageRef, data.photo);
      photoURL = await getDownloadURL(storageRef);
    }

    const payload = {
      title: data.title,
      description: data.description,
      photo: photoURL,
    };

    const response = await axiosClient.put(
      API_ROUTES.POSTS_WITH_ID(postId),
      payload,
      { headers }
    );

    return response.data;
  }

  async deletePost(postId: string) {
    const headers = await this.getAuthHeaders();

    const response = await axiosClient.delete(
      API_ROUTES.POSTS_WITH_ID(postId),
      {
        headers,
      }
    );

    return response.data;
  }

  async searchPosts(
    query: string,
    page = 0,
    hitsPerPage = 10
  ): Promise<PostWithAuthor[]> {
    const response = await axiosClient.post<PostWithAuthorResponse>(
      '/posts/search',
      {
        query,
        page,
        hitsPerPage,
      }
    );

    return response.data.posts;
  }
}

export const postService = new PostService();
