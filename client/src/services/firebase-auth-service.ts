import { getAuth } from 'firebase/auth';

class FirebaseAuthService {
  static async getIdToken(): Promise<string> {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      throw new Error('User not authenticated');
    }

    return user.getIdToken();
  }
}

export default FirebaseAuthService;
