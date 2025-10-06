import { RouterProvider } from 'react-router';
import { router } from './config/router';
import { useUserStore } from './lib/store/user-store';
import { useEffect } from 'react';
import { auth } from './config/firebase-config';

function App() {
  const { setUser, clearUser } = useUserStore();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser({
          id: user.uid,
          email: user.email,
          username: user.displayName || '',
          photoURL: user.photoURL || null,
        });
      } else {
        clearUser();
      }
    });

    return () => unsubscribe();
  }, [setUser, clearUser]);

  return <RouterProvider router={router} />;
}

export default App;
