import { Inject, Injectable } from '@nestjs/common';
import { app } from 'firebase-admin';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserRepository {
  private collection: FirebaseFirestore.CollectionReference;

  constructor(@Inject('FIREBASE_APP') private firebaseApp: app.App) {
    this.collection = firebaseApp.firestore().collection('users');
  }

  async findById(userId: string) {
    const doc = await this.collection.doc(userId).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  }

  async create(userId: string, data: CreateUserDto) {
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
