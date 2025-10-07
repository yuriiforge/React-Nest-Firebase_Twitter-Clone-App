import { RouterProvider } from 'react-router';
import { router } from './config/router';
import { useUserStore } from './lib/store/user-store';
import { useEffect } from 'react';
import { auth } from './config/firebase-config';
import { userService } from './services/user-service';

function App() {
  const { setUser, clearUser } = useUserStore();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        const response = await userService.getUserInfo();
        console.log(response);
        setUser(response);
      } else {
        clearUser();
      }
    });

    return () => unsubscribe();
  }, [setUser, clearUser]);

  return <RouterProvider router={router} />;
}

export default App;
