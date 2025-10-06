import { Request } from 'express';
import { FirebaseUser } from '../entities/user.entity';

export interface RequestWithUser extends Request {
  user: FirebaseUser;
}
