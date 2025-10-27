import {
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PostRepository } from '../post.repository';
import { CreatePostDto } from '../dto/create-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { Post } from '../entities/post';
import { UserRepository } from '../../user/user.repository';
import { PostWithAuthor } from '../entities/post-with-author';
import { PostSortType } from '../types/post-sort.type';
import { AlgoliaService } from '../../algolia/algolia.service';
import { PostEnrichmentService } from './post-enrichment.service';
import { FIRESTORE_PROVIDER } from '../../firebase/firebase.module';
import { Firestore } from 'firebase-admin/firestore';
import { AlgoliaPostWithAuthor } from '../../algolia/algolia-post.type';

@Injectable()
export class PostService {
  constructor(
    private postRepository: PostRepository,
    private userRepository: UserRepository,
    private algoliaService: AlgoliaService,
    private postEnrichmentService: PostEnrichmentService,
    @Inject(FIRESTORE_PROVIDER)
    private readonly db: Firestore,
  ) {}

  async searchPosts(
    query: string,
    page = 0,
    hitsPerPage = 10,
  ): Promise<PostWithAuthor[]> {
    try {
      const algoliaResult = await this.algoliaService.searchPosts(
        query,
        page,
        hitsPerPage,
      );

      const hits: AlgoliaPostWithAuthor[] = algoliaResult.hits;

      if (!hits.length) return [];

      const enrichedPosts: PostWithAuthor[] = await Promise.all(
        hits.map((hit) => this.mapAlgoliaHitToPostWithAuthor(hit)),
      );

      return enrichedPosts;
    } catch (err) {
      console.error('Failed to search posts:', err);
      throw new InternalServerErrorException('Could not search posts');
    }
  }

  async getPostWithAuthorById(postId: string): Promise<PostWithAuthor> {
    const post = await this.postRepository.findById(postId);
    if (!post)
      throw new NotFoundException(`Post with ID "${postId}" not found`);

    return this.postEnrichmentService.enrichPost(post);
  }

  async getAllPostsWithAuthors(
    userId?: string,
    page = 1,
    limit = 10,
    sortBy: PostSortType = 'createdAt',
  ): Promise<PostWithAuthor[]> {
    const offset = (page - 1) * limit;
    const posts = await this.postRepository.findAll(
      userId,
      offset,
      limit,
      sortBy,
    );
    return this.postEnrichmentService.enrichPosts(posts);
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
      const newPost = {
        title: data.title,
        description: data.description,
        userId,
        photoUrl: data.photo || null,
        likes: 0,
        dislikes: 0,
        comments: 0,
      };

      const createdPost = await this.postRepository.create(newPost);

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

      const updateData = {
        ...data,
        photoUrl:
          typeof data.photo === 'string' ? data.photo : existingPost.photoUrl,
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
      const commentsSnapshot = await this.db
        .collection('comments')
        .where('postId', '==', postId)
        .get();

      const batch = this.db.batch();
      commentsSnapshot.forEach((doc) => batch.delete(doc.ref));

      await this.postRepository.delete(postId);
      batch.delete(this.db.collection('posts').doc(postId));

      await batch.commit();

      return { success: true };
    } catch (err) {
      console.error('Failed to delete post:', err);
      throw new InternalServerErrorException('Could not delete post');
    }
  }

  private async mapAlgoliaHitToPostWithAuthor(
    hit: AlgoliaPostWithAuthor,
  ): Promise<PostWithAuthor> {
    const user = await this.userRepository.findById(hit.userId);

    return {
      id: hit.id,
      userId: hit.userId,
      title: hit.title,
      description: hit.description,
      author: user ? `${user.firstName} ${user.lastName}` : 'Unknown Author',
      avatar: user?.photoURL ?? '/default-avatar.png',
      likes: hit.likes ?? 0,
      dislikes: hit.dislikes ?? 0,
      comments: hit.comments ?? 0,
      likedBy: hit.likedBy ?? [],
      dislikedBy: hit.dislikedBy ?? [],
      updatedAt: new Date(hit.updatedAt),
    };
  }
}
