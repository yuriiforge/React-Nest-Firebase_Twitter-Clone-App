import {
  Body,
  Controller,
  Delete,
  Get,
  Put,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard';
import { UpdateUserDto } from './dto/update-user.dto';
import { type RequestWithUser } from '../auth/types/request-with-user';
import { FileInterceptor } from '@nestjs/platform-express';
import { type Express } from 'express';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @UseGuards(FirebaseAuthGuard)
  @Get()
  async getUserInfo(@Req() req: RequestWithUser) {
    const uid = req.user.uid;

    return this.userService.findUserById(uid);
  }

  @UseGuards(FirebaseAuthGuard)
  @Put()
  @UseInterceptors(FileInterceptor('photo'))
  async updateUser(
    @Body() data: UpdateUserDto,
    @Req() req: RequestWithUser,
    @UploadedFile() photo?: Express.Multer.File,
  ) {
    const uid = req.user.uid;

    return this.userService.updateUser(uid, data, photo);
  }

  @UseGuards(FirebaseAuthGuard)
  @Delete()
  async deleteUser(@Req() req: RequestWithUser) {
    const uid = req.user.uid;

    return this.userService.deleteUser(uid);
  }
}
