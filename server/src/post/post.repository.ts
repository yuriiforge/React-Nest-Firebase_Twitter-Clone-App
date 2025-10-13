import { Inject, Injectable } from '@nestjs/common';
import { app } from 'firebase-admin';
import { Post } from './entities/post';
import { UpdatePostDto } from './dto/update-post.dto';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { PostSortType } from './types/post-sort.type';

@Injectable()
export class PostRepository {
  private collection: FirebaseFirestore.CollectionReference;

  constructor(@Inject('FIREBASE_APP') private firebaseApp: app.App) {
    this.collection = firebaseApp.firestore().collection('posts');
  }

  async findAll(
    userId?: string,
    offset = 0,
    limit = 10,
    sortBy: PostSortType = 'createdAt',
  ): Promise<Post[]> {
    let query: FirebaseFirestore.Query = this.collection;

    if (userId) {
      query = query.where('userId', '==', userId);
    }

    query = query.orderBy(sortBy, 'desc').offset(offset).limit(limit);

    const snapshot = await query.get();

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Post, 'id'>),
    }));
  }

  async findById(postId: string): Promise<Post | null> {
    const doc = await this.collection.doc(postId).get();
    return doc.exists
      ? { id: doc.id, ...(doc.data() as Omit<Post, 'id'>) }
      : null;
  }

  async create(
    data: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Post> {
    const docRef = this.collection.doc();

    const newPost: Post = {
      id: docRef.id,
      ...data,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    await docRef.set(newPost);
    return newPost;
  }

  async update(postId: string, data: UpdatePostDto) {
    await this.collection.doc(postId).update({
      ...data,
      updatedAt: Timestamp.now(),
    });
  }

  async delete(postId: string) {
    await this.collection.doc(postId).delete();
  }

  async incrementCommentCount(postId: string): Promise<void> {
    const postRef = this.collection.doc(postId);
    await postRef.update({
      comments: FieldValue.increment(1),
    });
  }

  async decrementCommentCount(postId: string): Promise<void> {
    const postRef = this.collection.doc(postId);
    await postRef.update({
      comments: FieldValue.increment(-1),
    });
  }
}
