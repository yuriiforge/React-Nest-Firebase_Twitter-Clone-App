import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { app } from 'firebase-admin';

@Injectable()
export class UserService {
  constructor(
    private readonly usersRepo: UserRepository,
    @Inject('FIREBASE_APP') private readonly firebaseApp: app.App,
  ) {}

  async createUser(data: CreateUserDto, uid: string) {
    const exisingUser = await this.firebaseApp
      .auth()
      .getUserByEmail(data.email)
      .catch(() => null);

    if (exisingUser) {
      throw new ConflictException('User already exists');
    }

    const userProfile = {
      id: uid,
      email: data.email,
      name: data.name,
      surname: data.surname,
      photoURL: data.photoURL || undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await this.usersRepo.create(uid, userProfile);

    return userProfile;
  }

  async updateUser(data: UpdateUserDto) {}

  async findUserById(userId: string) {}

  async deleteUser(userId: string) {}
}
