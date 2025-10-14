import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CommentService } from '../comment.service';
import { FirebaseAuthGuard } from '../../auth/firebase-auth.guard';
import { type RequestWithUser } from '../../auth/types/request-with-user';
import { CreateCommentDto } from '../dto/create-comment.dto';

@Controller('posts/:postId/comments')
export class PostCommentsController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  @UseGuards(FirebaseAuthGuard)
  async createComment(
    @Param('postId') postId: string,
    @Req() req: RequestWithUser,
    @Body() data: CreateCommentDto,
  ) {
    const userId = req.user.uid;
    return this.commentService.createComment(
      postId,
      userId,
      data.text,
      data.parentId,
    );
  }

  @Get()
  async getCommentsForPost(@Param('postId') postId: string) {
    return this.commentService.getCommentsForPostWithUser(postId);
  }
}
