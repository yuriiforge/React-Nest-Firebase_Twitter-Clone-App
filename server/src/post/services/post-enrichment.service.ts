import { Injectable } from '@nestjs/common';
import { UserRepository } from '../../user/user.repository';
import { Post } from '../entities/post';
import { PostWithAuthor } from '../entities/post-with-author';

@Injectable()
export class PostEnrichmentService {
  constructor(private userRepository: UserRepository) {}

  async enrichPost(post: Post): Promise<PostWithAuthor> {
    const user = await this.userRepository.findById(post.userId);

    return {
      ...post,
      author: user ? `${user.firstName} ${user.lastName}` : 'Unknown Author',
      avatar: user?.photoURL ?? '/default-avatar.png',
      likes: post.likes ?? 0,
      dislikes: post.dislikes ?? 0,
      comments: post.comments ?? 0,
      updatedAt: post.updatedAt.toDate(),
    };
  }

  async enrichPosts(posts: Post[]): Promise<PostWithAuthor[]> {
    return Promise.all(posts.map((post) => this.enrichPost(post)));
  }
}
