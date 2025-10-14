import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { FirebaseModule } from './firebase/firebase.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PostModule } from './post/post.module';
import { CommentModule } from './comment/comment.module';
import { AlgoliaModule } from './algolia/algolia.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      isGlobal: true,
    }),
    FirebaseModule,
    AuthModule,
    UserModule,
    PostModule,
    CommentModule,
    AlgoliaModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule {}
