import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { PostService } from './post.service';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreatePostDto } from './dto/create-post.dto';
import { type RequestWithUser } from '../auth/types/request-with-user';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { plainToInstance } from 'class-transformer';

@Controller('posts')
export class PostController {
  constructor(private postService: PostService) {}

  @Post()
  @UseGuards(FirebaseAuthGuard)
  @UseInterceptors(FileInterceptor('photo'))
  async createPost(
    @Body() body: CreatePostDto,
    @Req() req: RequestWithUser,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    const uid = req.user.uid;

    return this.postService.createPost(uid, { ...body, photo });
  }

  @Get()
  @UseGuards(FirebaseAuthGuard)
  async getAllPosts(): Promise<PostResponseDto[]> {
    const posts = await this.postService.getAllPosts();
    return plainToInstance(PostResponseDto, posts, {
      excludeExtraneousValues: true,
    });
  }

  @Get('me')
  @UseGuards(FirebaseAuthGuard)
  async getAllUserPosts(
    @Req() req: RequestWithUser,
  ): Promise<PostResponseDto[]> {
    const uid = req.user.uid;
    const posts = await this.postService.getAllPosts(uid);
    return plainToInstance(PostResponseDto, posts, {
      excludeExtraneousValues: true,
    });
  }

  @Put(':id')
  @UseGuards(FirebaseAuthGuard)
  @UseInterceptors(FileInterceptor('photo'))
  async updatePost(
    @Param('id') postId: string,
    @Body() data: UpdatePostDto,
    @UploadedFile() photo?: Express.Multer.File,
  ) {
    return this.postService.updatePost(postId, { ...data, photo });
  }

  @Delete(':id')
  @UseGuards(FirebaseAuthGuard)
  async deletePost(@Param('id') postId: string) {
    return this.postService.deletePost(postId);
  }
}
