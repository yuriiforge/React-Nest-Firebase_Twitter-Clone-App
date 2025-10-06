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

  async findUserByUid(uid: string) {
    return this.usersRepo.findById(uid);
  }

  async createUser(data: CreateUserDto, uid: string) {
    const existingUser = await this.usersRepo.findByEmail(data.email);

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const [name, surname] = (data.username || '')
      .trim()
      .split(' ')
      .reduce(
        (acc, word, index) => {
          if (index === 0) acc[0] = word;
          else acc[1] += (acc[1] ? ' ' : '') + word;
          return acc;
        },
        ['', ''],
      );

    const userProfile = {
      id: uid,
      email: data.email,
      name: name,
      surname: surname,
      photoURL: data.photoURL || null,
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
