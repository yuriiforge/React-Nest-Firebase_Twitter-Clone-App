import { Request } from 'express';
import { FirebaseUser } from '../firebase-user';

export interface RequestWithUser extends Request {
  user: FirebaseUser;
}
