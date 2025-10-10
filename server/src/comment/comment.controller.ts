import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CommentService } from './comment.service';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard';
import { type RequestWithUser } from '../auth/types/request-with-user';
import { CreateCommentDto } from './dto/create-comment.dto';
import { plainToInstance } from 'class-transformer';
import { CommentResponseDto } from './dto/comment-response.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { CommentWithUserResponseDto } from './dto/comment-with-user-response.dto';

@Controller('posts/:postId/comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  @UseGuards(FirebaseAuthGuard)
  async createComment(
    @Param('postId') postId: string,
    @Req() req: RequestWithUser,
    @Body() data: CreateCommentDto,
  ) {
    const userId = req.user.uid;

    const comment = await this.commentService.createComment(
      postId,
      userId,
      data.text,
      data.parentId,
    );

    return plainToInstance(CreateCommentDto, comment, {
      excludeExtraneousValues: true,
    });
  }

  @Get()
  async getCommentsForPost(
    @Param('postId') postId: string,
  ): Promise<CommentResponseDto[]> {
    const comments =
      await this.commentService.getCommentsForPostWithUser(postId);

    return plainToInstance(CommentWithUserResponseDto, comments, {
      excludeExtraneousValues: true,
    });
  }

  @Patch(':commentId')
  @UseGuards(FirebaseAuthGuard)
  async updateComment(
    @Param('commentId') commentId: string,
    @Req() req: RequestWithUser,
    @Body() data: UpdateCommentDto,
  ): Promise<void> {
    const userId = req.user.uid;
    await this.commentService.updateComment(commentId, userId, data.text);
  }

  @Delete(':commentId')
  @UseGuards(FirebaseAuthGuard)
  async deleteComment(
    @Param('commentId') commentId: string,
    @Req() req: RequestWithUser,
  ): Promise<void> {
    const userId = req.user.uid;
    await this.commentService.deleteComment(commentId, userId);
  }
}
