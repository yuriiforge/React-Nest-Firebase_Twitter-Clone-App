import { Inject, Injectable } from '@nestjs/common';
import { app } from 'firebase-admin';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserRepository {
  private collection: FirebaseFirestore.CollectionReference;

  constructor(@Inject('FIREBASE_APP') private firebaseApp: app.App) {
    this.collection = firebaseApp.firestore().collection('users');
  }

  async findById(userId: string): Promise<User | null> {
    const doc = await this.collection.doc(userId).get();
    return doc.exists
      ? { id: doc.id, ...(doc.data() as Omit<User, 'id'>) }
      : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const doc = await this.collection.doc(email).get();
    return doc.exists
      ? { id: doc.id, ...(doc.data() as Omit<User, 'id'>) }
      : null;
  }

  async create(userId: string, data: User) {
    await this.collection.doc(userId).set(data);
  }

  async update(userId: string, data: UpdateUserDto) {
    await this.collection.doc(userId).update({
      ...data,
      updatedAt: new Date(),
    });
  }

  async delete(userId: string) {
    await this.collection.doc(userId).delete();
  }
}
