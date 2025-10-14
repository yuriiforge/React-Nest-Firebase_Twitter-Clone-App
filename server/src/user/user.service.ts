import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './user.entity';
import { FIRESTORE_PROVIDER } from '../firebase/firebase.module';
import { Firestore } from 'firebase-admin/firestore';

@Injectable()
export class UserService {
  constructor(
    @Inject(FIRESTORE_PROVIDER)
    private readonly db: Firestore,
    private readonly usersRepo: UserRepository,
  ) {}

  async findUserByUid(uid: string) {
    return this.usersRepo.findById(uid);
  }

  async createUser(data: CreateUserDto, uid: string): Promise<User> {
    const existingUser = await this.usersRepo.findByEmail(data.email);

    if (existingUser) throw new ConflictException('User already exists');

    const { firstName, lastName } = this.extractNameParts(data.name);

    const userProfile = {
      id: uid,
      email: data.email,
      firstName,
      lastName,
      photoURL: typeof data.photoURL === 'string' ? data.photoURL : null,
      authMethod: [data.authMethod],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await this.usersRepo.create(uid, userProfile);

    return userProfile;
  }

  async updateUser(userId: string, data?: UpdateUserDto): Promise<User> {
    const user = await this.usersRepo.findById(userId);

    if (!user) {
      throw new NotFoundException(`User with id ${userId} does not exist`);
    }

    const updatedUser = {
      ...user,
      firstName: data?.firstName ?? user.firstName,
      lastName: data?.lastName ?? user.lastName,
      photoURL: typeof data?.photo === 'string' ? data.photo : user.photoURL,
    };

    await this.usersRepo.update(userId, updatedUser);

    return updatedUser;
  }

  async findUserById(userId: string): Promise<User | null> {
    const user = await this.usersRepo.findById(userId);

    if (!user)
      throw new NotFoundException(`User with id ${userId} does not exist`);

    return user;
  }

  async deleteUser(userId: string) {
    const userRef = this.db.collection('users').doc(userId);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      throw new NotFoundException(`User with id ${userId} does not exist`);
    }

    const batch = this.db.batch();

    const postsSnapshot = await this.db
      .collection('posts')
      .where('userId', '==', userId)
      .get();
    postsSnapshot.forEach((doc) => batch.delete(doc.ref));

    const commentsSnapshot = await this.db
      .collection('comments')
      .where('userId', '==', userId)
      .get();
    commentsSnapshot.forEach((doc) => batch.delete(doc.ref));

    batch.delete(userRef);
    await batch.commit();

    return { success: true };
  }

  private extractNameParts(fullName: string): {
    firstName: string;
    lastName: string;
  } {
    const normalizedName = fullName.trim().replace(/\s+/g, ' ');

    const parts = normalizedName.split(' ');

    if (parts.length < 2) {
      return {
        firstName: parts[0] || '',
        lastName: parts.length === 1 ? parts[0] : '',
      };
    }

    const lastName = parts[parts.length - 1];

    const firstName = parts.slice(0, parts.length - 1).join(' ');

    return { firstName, lastName };
  }
}
