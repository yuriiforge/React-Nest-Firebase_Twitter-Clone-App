import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CommentRepository } from './comment.repository';
import { PostRepository } from '../post/post.repository';
import { Comment } from './entities/comment.entity';

@Injectable()
export class CommentService {
  constructor(
    private readonly commentRepository: CommentRepository,
    private readonly postRepository: PostRepository,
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
