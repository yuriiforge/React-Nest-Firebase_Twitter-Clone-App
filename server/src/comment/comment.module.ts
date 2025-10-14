import { Module } from '@nestjs/common';
import { FirebaseModule } from '../firebase/firebase.module';
import { PostModule } from '../post/post.module';
import { CommentService } from './comment.service';
import { CommentRepository } from './comment.repository';
import { UserModule } from '../user/user.module';
import { CommentsController } from './controllers/comment.controller';
import { PostCommentsController } from './controllers/post-comment.controller';

@Module({
  imports: [FirebaseModule, PostModule, UserModule],
  controllers: [CommentsController, PostCommentsController],
  providers: [CommentService, CommentRepository],
  exports: [],
})
export class CommentModule {}
