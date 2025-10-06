import { Module } from '@nestjs/common';
import { FirebaseAuthGuard } from './guards/firebase-auth.guard';
import { FirebaseModule } from '../firebase/firebase.module';
import { AuthController } from './auth.controller';
import { UserModule } from '../user/user.module';

@Module({
  imports: [FirebaseModule, UserModule],
  providers: [FirebaseAuthGuard],
  controllers: [AuthController],
  exports: [FirebaseAuthGuard],
})
export class AuthModule {}
