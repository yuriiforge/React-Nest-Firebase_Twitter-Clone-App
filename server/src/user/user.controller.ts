import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @UseGuards(FirebaseAuthGuard)
  @Post('register')
  async registerUser(@Body() createUserDto: CreateUserDto, @Req() req: any) {
    const uid = req.user.uid;

    return this.userService.createUser(createUserDto, uid);
  }
}
