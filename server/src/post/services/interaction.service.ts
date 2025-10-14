import {
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { FieldValue, Firestore } from 'firebase-admin/firestore';
import { Post } from '../entities/post';

@Injectable()
export class InteractionService {
  constructor(@Inject('FIRESTORE') private db: Firestore) {}

  private async handleInteraction(
    postId: string,
    userId: string,
    type: 'like' | 'dislike',
  ) {
    const postRef = this.db.collection('posts').doc(postId);

    try {
      await this.db.runTransaction(async (transaction) => {
        const postDoc = await transaction.get(postRef);
        if (!postDoc.exists) throw new NotFoundException('Post not found');

        const data = postDoc.data() as Post;
        const likedBy = data?.likedBy || [];
        const dislikedBy = data?.dislikedBy || [];

        const incrementField = type === 'like' ? 'likes' : 'dislikes';
        const arrayField = type === 'like' ? 'likedBy' : 'dislikedBy';
        const oppositeIncrementField = type === 'like' ? 'dislikes' : 'likes';
        const oppositeArrayField = type === 'like' ? 'dislikedBy' : 'likedBy';

        const alreadyInteracted =
          type === 'like'
            ? likedBy.includes(userId)
            : dislikedBy.includes(userId);
        const hasOpposite =
          type === 'like'
            ? dislikedBy.includes(userId)
            : likedBy.includes(userId);

        const updates: Record<string, any> = {};

        if (alreadyInteracted) {
          updates[incrementField] = FieldValue.increment(-1);
          updates[arrayField] = FieldValue.arrayRemove(userId);
        } else if (hasOpposite) {
          updates[incrementField] = FieldValue.increment(1);
          updates[arrayField] = FieldValue.arrayUnion(userId);
          updates[oppositeIncrementField] = FieldValue.increment(-1);
          updates[oppositeArrayField] = FieldValue.arrayRemove(userId);
        } else {
          updates[incrementField] = FieldValue.increment(1);
          updates[arrayField] = FieldValue.arrayUnion(userId);
        }

        transaction.update(postRef, updates);
      });
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException(
        `Could not process ${type} request`,
      );
    }
  }

  async likePost(postId: string, userId: string) {
    return this.handleInteraction(postId, userId, 'like');
  }

  async dislikePost(postId: string, userId: string) {
    return this.handleInteraction(postId, userId, 'dislike');
  }
}
