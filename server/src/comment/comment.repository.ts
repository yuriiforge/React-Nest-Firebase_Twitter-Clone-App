import { Inject, Injectable } from '@nestjs/common';
import { Comment } from './entities/comment.entity';
import {
  CollectionReference,
  Firestore,
  Timestamp,
} from 'firebase-admin/firestore';

@Injectable()
export class CommentRepository {
  private readonly collection: CollectionReference<Comment>;

  constructor(@Inject('FIRESTORE') private db: Firestore) {
    this.collection = this.db.collection(
      'comments',
    ) as CollectionReference<Comment>;
  }

  async create(
    postId: string,
    userId: string,
    text: string,
    parentId: string | null = null,
  ): Promise<Comment> {
    const docRef = this.collection.doc();
    const newComment = {
      id: docRef.id,
      postId,
      userId,
      text,
      parentId,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    await docRef.set(newComment);
    return newComment;
  }

  async findById(id: string): Promise<Comment | null> {
    const docRef = this.collection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return null;
    }

    return doc.data() as Comment;
  }

  async findAllByPostId(postId: string): Promise<Comment[]> {
    const snapshot = await this.collection
      .where('postId', '==', postId)
      .orderBy('createdAt', 'desc')
      .get();
    return snapshot.docs.map((doc) => doc.data());
  }

  async update(commentId: string, text: string): Promise<void> {
    const docRef = this.collection.doc(commentId);
    await docRef.update({
      text: text,
      updatedAt: Timestamp.now(),
    });
  }

  async delete(commentId: string): Promise<void> {
    const docRef = this.collection.doc(commentId);
    await docRef.delete();
  }
}
