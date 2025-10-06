import { Request } from 'express';
import { FirebaseUser } from '../entities/firebase-user';

export interface RequestWithUser extends Request {
  user: FirebaseUser;
}
