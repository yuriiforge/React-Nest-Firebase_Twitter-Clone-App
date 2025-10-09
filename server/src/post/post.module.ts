import { forwardRef, Module } from '@nestjs/common';
import { PostRepository } from './post.repository';
import { PostService } from './services/post.service';
import { PostController } from './post.controller';
import { FirebaseModule } from '../firebase/firebase.module';
import { UserModule } from '../user/user.module';
import { InteractionService } from './services/interaction.service';

@Module({
  imports: [FirebaseModule, forwardRef(() => UserModule)],
  providers: [PostRepository, PostService, InteractionService],
  controllers: [PostController],
  exports: [PostService, PostRepository],
})
export class PostModule {}
