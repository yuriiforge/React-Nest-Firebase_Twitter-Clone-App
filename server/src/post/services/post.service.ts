import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PostRepository } from '../post.repository';
import { CreatePostDto } from '../dto/create-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { getStorage } from 'firebase-admin/storage';
import { Post } from '../entities/post';
import { UserRepository } from '../../user/user.repository';
import { PostWithAuthor } from '../entities/post-with-author';
import { PostSortType } from '../types/post-sort.type';
import { AlgoliaService } from '../../algolia/algolia.service';

@Injectable()
export class PostService {
  constructor(
    private postRepository: PostRepository,
    private userRepository: UserRepository,
    private algoliaService: AlgoliaService,
  ) {}

  async searchPosts(query: string): Promise<PostWithAuthor[]> {
    try {
      const { hits } = await this.algoliaService.searchPosts(query);

      const postIds = hits.map((hit) => hit.objectID);

      if (!postIds.length) return [];

      const posts = await this.postRepository.findAll();

      const filteredPosts = posts.filter((post) => postIds.includes(post.id));

      const enrichedPosts: PostWithAuthor[] = await Promise.all(
        filteredPosts.map(async (post) => {
          const user = await this.userRepository.findById(post.userId);
          return {
            ...post,
            author: user
              ? `${user.firstName} ${user.lastName}`
              : 'Unknown Author',
            avatar: user?.photoURL ?? '/default-avatar.png',
            likes: post.likes ?? 0,
            dislikes: post.dislikes ?? 0,
            comments: post.comments ?? 0,
            updatedAt: post.updatedAt.toDate(),
          };
        }),
      );

      return enrichedPosts;
    } catch (err) {
      console.error('Failed to search posts:', err);
      throw new InternalServerErrorException('Could not search posts');
    }
  }

  async getPostWithAuthorById(postId: string): Promise<PostWithAuthor> {
    try {
      const post = await this.postRepository.findById(postId);

      if (!post) {
        throw new NotFoundException(`Post with ID "${postId}" not found`);
      }

      const user = await this.userRepository.findById(post.userId);

      const enrichedPost: PostWithAuthor = {
        ...post,
        author: user ? `${user.firstName} ${user.lastName}` : 'Unknown Author',
        avatar: user?.photoURL ?? '/default-avatar.png',
        likes: post.likes ?? 0,
        dislikes: post.dislikes ?? 0,
        comments: post.comments ?? 0,
        updatedAt: post.updatedAt.toDate(),
      };

      return enrichedPost;
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw err;
      }
      console.error(`Failed to fetch post with id ${postId}:`, err);
      throw new InternalServerErrorException('Could not fetch the post');
    }
  }

  async getAllPostsWithAuthors(
    userId?: string,
    page = 1,
    limit = 10,
    sortBy: PostSortType = 'createdAt',
  ): Promise<PostWithAuthor[]> {
    try {
      const offset = (page - 1) * limit;
      const posts = await this.postRepository.findAll(
        userId,
        offset,
        limit,
        sortBy,
      );

      const enrichedPosts = await Promise.all(
        posts.map(async (post) => {
          const user = await this.userRepository.findById(post.userId);
          return {
            ...post,
            author: user ? `${user.firstName} ${user.lastName}` : 'Unknown',
            avatar: user?.photoURL ?? '/default-avatar.png',
            likes: post.likes ?? 0,
            dislikes: post.dislikes ?? 0,
            comments: post.comments ?? 0,
            updatedAt: post.updatedAt.toDate(),
          };
        }),
      );

      return enrichedPosts;
    } catch (err) {
      console.error('Failed to fetch post:', err);
      throw new InternalServerErrorException('Could not fetch all posts');
    }
  }

  async getAllPostsOfUser(
    userId: string,
    page = 1,
    limit = 12,
    sortBy: PostSortType = 'createdAt',
  ): Promise<Post[]> {
    try {
      const offset = (page - 1) * limit;
      const posts = await this.postRepository.findAll(
        userId,
        offset,
        limit,
        sortBy,
      );
      return posts;
    } catch (err) {
      console.error('Failed to fetch user posts:', err);
      throw new InternalServerErrorException('Could not fetch posts of user');
    }
  }

  async getPostById(postId: string): Promise<Post | null> {
    try {
      const post = await this.postRepository.findById(postId);
      if (!post) {
        throw new NotFoundException(`Post with ID ${postId} not found`);
      }

      return post;
    } catch (err) {
      console.error('Failed to fetch post:', err);
      throw new InternalServerErrorException('Could not fetch the post');
    }
  }

  async createPost(userId: string, data: CreatePostDto): Promise<Post> {
    try {
      let photoUrl: string | null = null;

      if (data.photo) {
        const bucket = getStorage().bucket();
        const filename = `posts/${Date.now()}_${data.photo.originalname}`;
        const file = bucket.file(filename);

        await file.save(data.photo.buffer, {
          contentType: data.photo.mimetype,
          public: true,
        });

        photoUrl = `https://storage.googleapis.com/${bucket.name}/${filename}`;
      }

      const newPost = {
        title: data.title,
        description: data.description,
        userId,
        photoUrl: photoUrl || null,
        likes: 0,
        dislikes: 0,
        comments: 0,
      };

      const createdPost = await this.postRepository.create(newPost);

      await this.algoliaService.savePosts([
        {
          id: createdPost.id,
          title: createdPost.title,
          description: createdPost.description,
          userId: createdPost.userId,
        },
      ]);

      return createdPost;
    } catch (err) {
      console.error('Failed to create post:', err);
      throw new InternalServerErrorException('Could not create post');
    }
  }

  async updatePost(postId: string, data: UpdatePostDto) {
    try {
      const existingPost = await this.postRepository.findById(postId);
      if (!existingPost) {
        throw new NotFoundException(`Post with ID ${postId} not found`);
      }

      const bucket = getStorage().bucket();
      let newPhotoUrl = existingPost.photoUrl;

      if (data.photo) {
        if (existingPost.photoUrl) {
          try {
            const objectPath = existingPost.photoUrl
              .split(`${bucket.name}/`)[1]
              .split('?')[0];

            await bucket.file(objectPath).delete();
          } catch (error) {
            console.error(
              'Failed to delete old photo, continuing update:',
              error,
            );
          }
        }

        const newFilename = `posts/${Date.now()}_${data.photo.originalname}`;
        const file = bucket.file(newFilename);
        await file.save(data.photo.buffer, {
          contentType: data.photo.mimetype,
          public: true,
        });
        newPhotoUrl = `https://storage.googleapis.com/${bucket.name}/${newFilename}`;
      }

      const updateData = {
        ...data,
        photoUrl: newPhotoUrl,
      };

      await this.postRepository.update(postId, updateData);

      return { success: true };
    } catch (err) {
      console.error('Failed to update post:', err);
      throw new InternalServerErrorException('Could not update post');
    }
  }

  async deletePost(postId: string) {
    try {
      await this.postRepository.delete(postId);
      return { success: true };
    } catch (err) {
      console.error('Failed to delete post:', err);
      throw new InternalServerErrorException('Could not delete post');
    }
  }
}
