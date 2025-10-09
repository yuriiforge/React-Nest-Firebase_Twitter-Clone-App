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

  async likePost(postId: string, userId: string): Promise<void> {
    const postRef = this.db.collection('posts').doc(postId);

    try {
      await this.db.runTransaction(async (transaction) => {
        const postDoc = await transaction.get(postRef);
        if (!postDoc.exists) {
          throw new NotFoundException('Post not found');
        }

        const data = postDoc.data() as Post;
        const likedBy = data?.likedBy || [];
        const dislikedBy = data?.dislikedBy || [];

        if (likedBy.includes(userId)) {
          transaction.update(postRef, {
            likes: FieldValue.increment(-1),
            likedBy: FieldValue.arrayRemove(userId),
          });
        } else if (dislikedBy.includes(userId)) {
          transaction.update(postRef, {
            likes: FieldValue.increment(1),
            likedBy: FieldValue.arrayUnion(userId),
            dislikes: FieldValue.increment(-1),
            dislikedBy: FieldValue.arrayRemove(userId),
          });
        } else {
          transaction.update(postRef, {
            likes: FieldValue.increment(1),
            likedBy: FieldValue.arrayUnion(userId),
          });
        }
      });
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException('Could not process like request');
    }
  }

  async dislikePost(postId: string, userId: string): Promise<void> {
    const postRef = this.db.collection('posts').doc(postId);

    try {
      await this.db.runTransaction(async (transaction) => {
        const postDoc = await transaction.get(postRef);
        if (!postDoc.exists) {
          throw new NotFoundException('Post not found');
        }

        const data = postDoc.data() as Post;
        const likedBy = data?.likedBy || [];
        const dislikedBy = data?.dislikedBy || [];

        if (dislikedBy.includes(userId)) {
          transaction.update(postRef, {
            dislikes: FieldValue.increment(-1),
            dislikedBy: FieldValue.arrayRemove(userId),
          });
        } else if (likedBy.includes(userId)) {
          transaction.update(postRef, {
            dislikes: FieldValue.increment(1),
            dislikedBy: FieldValue.arrayUnion(userId),
            likes: FieldValue.increment(-1),
            likedBy: FieldValue.arrayRemove(userId),
          });
        } else {
          transaction.update(postRef, {
            dislikes: FieldValue.increment(1),
            dislikedBy: FieldValue.arrayUnion(userId),
          });
        }
      });
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException(
        'Could not process dislike request',
      );
    }
  }
}
