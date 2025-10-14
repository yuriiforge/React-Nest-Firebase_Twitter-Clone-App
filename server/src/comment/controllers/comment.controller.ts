import {
  Body,
  Controller,
  Delete,
  Param,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CommentService } from '../comment.service';
import { FirebaseAuthGuard } from '../../auth/firebase-auth.guard';
import { type RequestWithUser } from '../../auth/types/request-with-user';

import { UpdateCommentDto } from '../dto/update-comment.dto';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentService: CommentService) {}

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
