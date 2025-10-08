import { RouterProvider } from 'react-router';
import { router } from './config/router';
import { useUserStore } from './lib/store/user-store';
import { useEffect } from 'react';
import { auth } from './config/firebase-config';
import { userService } from './services/user-service';
import { Toaster, toast } from 'react-hot-toast';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './config/query-client-config';

function App() {
  const { setUser, clearUser } = useUserStore();

  useEffect(() => {
    let isInitial = true;

    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          await firebaseUser.reload();

          const response = await userService.getUserInfo();

          setUser({
            ...response,
            emailVerified: firebaseUser.emailVerified,
          });
          console.log({
            ...response,
            emailVerified: firebaseUser.emailVerified,
          });
        } catch (err) {
          console.error(err);
          toast.error('Failed to fetch user info');
        }
      } else {
        clearUser();
        if (!isInitial) {
          toast('You have logged out');
        }
      }

      isInitial = false;
    });

    return () => unsubscribe();
  }, [setUser, clearUser]);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster position="top-right" reverseOrder={false} />
    </QueryClientProvider>
  );
}

export default App;
