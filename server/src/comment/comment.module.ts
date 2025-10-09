import { Module } from '@nestjs/common';
import { FirebaseModule } from '../firebase/firebase.module';
import { PostModule } from '../post/post.module';
import { CommentService } from './comment.service';
import { CommentRepository } from './comment.repository';
import { CommentController } from './comment.controller';

@Module({
  imports: [FirebaseModule, PostModule],
  controllers: [CommentController],
  providers: [CommentService, CommentRepository],
  exports: [],
})
export class CommentModule {}
