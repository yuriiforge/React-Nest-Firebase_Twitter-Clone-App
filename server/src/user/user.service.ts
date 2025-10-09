import {
  ConflictException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { app } from 'firebase-admin';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    private readonly usersRepo: UserRepository,
    @Inject('FIREBASE_APP') private readonly firebaseApp: app.App,
  ) {}

  async findUserByUid(uid: string) {
    return this.usersRepo.findById(uid);
  }

  async createUser(
    data: CreateUserDto,
    uid: string,
    file?: Express.Multer.File,
  ): Promise<User> {
    const existingUser = await this.usersRepo.findByEmail(data.email);

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const { firstName, lastName } = this.extractNameParts(data.name);

    let photoURL: string | null = null;

    if (file) {
      const storageRef = this.firebaseApp
        .storage()
        .bucket()
        .file(`users/${uid}/${file.originalname}`);

      await storageRef.save(file.buffer, { contentType: file.mimetype });
      await storageRef.makePublic();

      photoURL = storageRef.publicUrl();
    } else if (typeof data.photo === 'string') {
      photoURL = data.photo;
    }

    const userProfile = {
      id: uid,
      email: data.email,
      firstName,
      lastName,
      photoURL,
      authMethod: [data.authMethod],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await this.usersRepo.create(uid, userProfile);

    return userProfile;
  }

  async updateUser(
    userId: string,
    data?: UpdateUserDto,
    file?: Express.Multer.File,
  ): Promise<User> {
    const user = await this.usersRepo.findById(userId);

    if (!user) {
      throw new NotFoundException(`User with id ${userId} do not exists`);
    }

    let photoURL = user.photoURL;

    if (file) {
      try {
        const storageRef = this.firebaseApp
          .storage()
          .bucket()
          .file(`users/${userId}/${file.originalname}`);
        await storageRef.save(file.buffer, { contentType: file.mimetype });
        await storageRef.makePublic();
        photoURL = storageRef.publicUrl();
      } catch (error) {
        console.error(error);
        throw new InternalServerErrorException('Failed to upload photo');
      }
    }

    const updatedUser = {
      ...user,
      firstName: data?.firstName ?? user.firstName,
      lastName: data?.lastName ?? user.lastName,
      photoURL: file ? photoURL : user.photoURL,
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
    const user = await this.usersRepo.findById(userId);

    if (!user)
      throw new NotFoundException(`User with id ${userId} does not exist`);

    await this.usersRepo.delete(userId);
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
