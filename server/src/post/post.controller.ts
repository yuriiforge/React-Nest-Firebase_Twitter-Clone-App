import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PostService } from './services/post.service';
import { FirebaseAuthGuard } from '../auth/firebase-auth.guard';
import { CreatePostDto } from './dto/create-post.dto';
import { type RequestWithUser } from '../auth/types/request-with-user';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { plainToInstance } from 'class-transformer';
import { PostWithAuthorResponseDto } from './dto/post-with-author-response.dto';
import { InteractionService } from './services/interaction.service';
import { type PostSortType } from './types/post-sort.type';
import { SearchPostsDto } from './dto/searh-posts.dto';

@Controller('posts')
export class PostController {
  constructor(
    private postService: PostService,
    private interactionService: InteractionService,
  ) {}

  @Post()
  @UseGuards(FirebaseAuthGuard)
  async createPost(@Body() body: CreatePostDto, @Req() req: RequestWithUser) {
    const uid = req.user.uid;

    return this.postService.createPost(uid, body);
  }

  @Post('/search')
  async searchPosts(@Body() body: SearchPostsDto) {
    const { query, page = 0, hitsPerPage = 10 } = body;

    const result = await this.postService.searchPosts(query, page, hitsPerPage);

    return {
      posts: result,
      page,
      hitsPerPage,
      totalHits: result.length,
      totalPages: Math.ceil(result.length / hitsPerPage),
    };
  }

  @Get()
  async getAllPostsWithAuthors(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sortBy') sortBy: PostSortType = 'createdAt',
  ): Promise<PostWithAuthorResponseDto[]> {
    const posts = await this.postService.getAllPostsWithAuthors(
      undefined,
      Number(page),
      Number(limit),
      sortBy,
    );
    return plainToInstance(PostWithAuthorResponseDto, posts, {
      excludeExtraneousValues: true,
    });
  }

  @Get('me')
  @UseGuards(FirebaseAuthGuard)
  async getMyPosts(
    @Req() req: RequestWithUser,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sortBy') sortBy: PostSortType = 'createdAt',
  ): Promise<PostWithAuthorResponseDto[]> {
    const uid = req.user.uid;
    const posts = await this.postService.getAllPostsWithAuthors(
      uid,
      Number(page),
      Number(limit),
      sortBy,
    );

    return plainToInstance(PostWithAuthorResponseDto, posts, {
      excludeExtraneousValues: true,
    });
  }

  @Get(':id')
  async getPost(@Param('id') postId: string): Promise<PostResponseDto> {
    const post = await this.postService.getPostById(postId);

    return plainToInstance(PostResponseDto, post, {
      excludeExtraneousValues: true,
    });
  }

  @Get(':id/with-author')
  async getPostWithAuthor(
    @Param('id') postId: string,
  ): Promise<PostWithAuthorResponseDto> {
    const postWithAuthor = await this.postService.getPostWithAuthorById(postId);

    return plainToInstance(PostWithAuthorResponseDto, postWithAuthor, {
      excludeExtraneousValues: true,
    });
  }

  @Put(':id')
  @UseGuards(FirebaseAuthGuard)
  async updatePost(@Param('id') postId: string, @Body() data: UpdatePostDto) {
    return this.postService.updatePost(postId, data);
  }

  @Delete(':id')
  @UseGuards(FirebaseAuthGuard)
  async deletePost(@Param('id') postId: string) {
    return this.postService.deletePost(postId);
  }

  @Post(':id/like')
  @UseGuards(FirebaseAuthGuard)
  async likePost(
    @Param('id') postId: string,
    @Req() req: RequestWithUser,
  ): Promise<void> {
    const userId = req.user.uid;
    return this.interactionService.likePost(postId, userId);
  }

  @Post(':id/dislike')
  @UseGuards(FirebaseAuthGuard)
  async dislikePost(
    @Param('id') postId: string,
    @Req() req: RequestWithUser,
  ): Promise<void> {
    const userId = req.user.uid;
    return this.interactionService.dislikePost(postId, userId);
  }
}
