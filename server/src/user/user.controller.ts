import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard';
import { type RequestWithUser } from './types/request-with-user';

@Controller('auth')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(FirebaseAuthGuard)
  @Post()
  async authenticate(
    @Body() userData: Partial<CreateUserDto>,
    @Req() req: RequestWithUser,
  ) {
    const uid = req.user.uid;

    let user = await this.userService.findUserByUid(uid);

    if (!user) {
      user = await this.userService.createUser(userData as CreateUserDto, uid);
    }

    return user;
  }
}
