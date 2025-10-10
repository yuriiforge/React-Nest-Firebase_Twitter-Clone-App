import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CommentRepository } from './comment.repository';
import { PostRepository } from '../post/post.repository';
import { Comment } from './entities/comment.entity';
import { UserRepository } from '../user/user.repository';

@Injectable()
export class CommentService {
  constructor(
    private readonly commentRepository: CommentRepository,
    private readonly postRepository: PostRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async createComment(
    postId: string,
    userId: string,
    text: string,
    parentId?: string,
  ): Promise<Comment> {
    const newComment = await this.commentRepository.create(
      postId,
      userId,
      text,
      parentId,
    );

    await this.postRepository.incrementCommentCount(postId);
    return newComment;
  }

  async getCommentsForPost(postId: string): Promise<Comment[]> {
    return this.commentRepository.findAllByPostId(postId);
  }

  async getCommentsForPostWithUser(postId: string) {
    const comments = await this.commentRepository.findAllByPostId(postId);

    const commentsWithUser = await Promise.all(
      comments.map(async (comment) => {
        try {
          const userRecord = await this.userRepository.findById(comment.userId);

          return {
            ...comment,
            updatedAt: comment.updatedAt?.toDate() ?? null,
            user: {
              id: userRecord?.id,
              firstName: userRecord?.firstName,
              lastName: userRecord?.lastName,
              photoURL: userRecord?.photoURL,
            },
          };
        } catch (err) {
          console.error('Failed to fetch user for comment:', err);
          return {
            ...comment,
            user: {
              uid: comment.userId,
              displayName: 'Unknown user',
              photoURL: null,
            },
          };
        }
      }),
    );

    return commentsWithUser;
  }

  async updateComment(
    commentId: string,
    userId: string,
    text: string,
  ): Promise<void> {
    const comment = await this.commentRepository.findById(commentId);

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    if (comment.userId !== userId) {
      throw new ForbiddenException(
        'You are not authorized to edit this comment',
      );
    }
    return this.commentRepository.update(commentId, text);
  }

  async deleteComment(commentId: string, userId: string): Promise<void> {
    const comment = await this.commentRepository.findById(commentId);
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    if (comment.userId !== userId) {
      throw new ForbiddenException(
        'You are not authorized to delete this comment',
      );
    }

    await this.commentRepository.delete(commentId);
    await this.postRepository.decrementCommentCount(comment.postId);
  }
}
