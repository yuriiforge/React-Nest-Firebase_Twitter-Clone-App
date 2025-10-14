import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { FirebaseAuthGuard } from './firebase-auth.guard';
import { type RequestWithUser } from './types/request-with-user';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { UserService } from '../user/user.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(FirebaseAuthGuard)
  @Post()
  async authenticate(
    @Body() userData: CreateUserDto,
    @Req() req: RequestWithUser,
  ) {
    const uid = req.user.uid;

    let user = await this.userService.findUserByUid(uid);

    if (!user) {
      user = await this.userService.createUser(userData, uid);
    }

    return user;
  }
}
