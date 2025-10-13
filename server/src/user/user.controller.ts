import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Put,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard';
import { UpdateUserDto } from './dto/update-user.dto';
import { type RequestWithUser } from '../auth/types/request-with-user';
import { FileInterceptor } from '@nestjs/platform-express';
import { type Express } from 'express';
import { UserResponseDto } from './dto/user-response.dto';
import { plainToInstance } from 'class-transformer';
import { PostService } from '../post/services/post.service';
import { PostResponseDto } from '../post/dto/post-response.dto';
import { type PostSortType } from '../post/types/post-sort.type';

@Controller('users')
export class UserController {
  constructor(
    private userService: UserService,
    private postService: PostService,
  ) {}

  @UseGuards(FirebaseAuthGuard)
  @Get('me')
  async getUserInfo(
    @Req() req: RequestWithUser,
  ): Promise<UserResponseDto | null> {
    const uid = req.user.uid;

    const user = await this.userService.findUserById(uid);
    if (!user) return null;

    return plainToInstance(UserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }

  @Get(':id')
  @UseGuards(FirebaseAuthGuard)
  async getUserById(@Param('id') userId: string) {
    const user = await this.userService.findUserById(userId);

    return plainToInstance(UserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }

  @Get(':id/posts')
  @UseGuards(FirebaseAuthGuard)
  async getPostsOfUser(
    @Param('id') userId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 12,
    @Query('sortBy') sortBy: PostSortType = 'createdAt',
  ) {
    const posts = await this.postService.getAllPostsOfUser(
      userId,
      Number(page),
      Number(limit),
      sortBy,
    );

    return plainToInstance(PostResponseDto, posts, {
      excludeExtraneousValues: true,
    });
  }

  @UseGuards(FirebaseAuthGuard)
  @Put('me')
  @UseInterceptors(FileInterceptor('photo'))
  async updateUser(
    @Body() data: UpdateUserDto,
    @Req() req: RequestWithUser,
    @UploadedFile() photo?: Express.Multer.File,
  ): Promise<UserResponseDto> {
    const uid = req.user.uid;

    const updatedUser = await this.userService.updateUser(uid, data, photo);

    return plainToInstance(UserResponseDto, updatedUser, {
      excludeExtraneousValues: true,
    });
  }

  @UseGuards(FirebaseAuthGuard)
  @Delete()
  async deleteUser(@Req() req: RequestWithUser) {
    const uid = req.user.uid;

    return this.userService.deleteUser(uid);
  }
}
