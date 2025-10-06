import { ROUTES } from '@/lib/constants/routes';
import FeedPage from '@/pages/feed/feed';
import HomePage from '@/pages/Home';
import LoginPage from '@/pages/login/Login';
import RegisterPage from '@/pages/register/Register';
import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: ROUTES.BASE,
    element: <HomePage />,
  },
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },
  {
    path: ROUTES.REGISTER,
    element: <RegisterPage />,
  },
  {
    path: ROUTES.FEED,
    element: <FeedPage />,
  },
]);
