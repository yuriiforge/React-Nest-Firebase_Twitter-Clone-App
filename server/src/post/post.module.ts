import { forwardRef, Module } from '@nestjs/common';
import { PostRepository } from './post.repository';
import { PostService } from './services/post.service';
import { PostController } from './post.controller';
import { FirebaseModule } from '../firebase/firebase.module';
import { UserModule } from '../user/user.module';
import { InteractionService } from './services/interaction.service';
import { AlgoliaModule } from '../algolia/algolia.module';
import { PostEnrichmentService } from './services/post-enrichment.service';

@Module({
  imports: [FirebaseModule, forwardRef(() => UserModule), AlgoliaModule],
  providers: [
    PostRepository,
    PostService,
    InteractionService,
    PostEnrichmentService,
  ],
  controllers: [PostController],
  exports: [PostService, PostRepository],
})
export class PostModule {}
