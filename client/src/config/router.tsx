import Layout from '@/components/layout/base-layout';
import PrivateRoute from '@/components/private-route';
import PublicRoute from '@/components/public-route';
import { ROUTES } from '@/lib/constants/routes';
import FeedPage from '@/pages/feed/feed';
import HomePage from '@/pages/Home';
import LoginPage from '@/pages/login/Login';
import PostDetailsPage from '@/pages/post-details/PostDetails';
import ProfilePage from '@/pages/profile/profile';
import RegisterPage from '@/pages/register/Register';
import UserProfilePage from '@/pages/users/user-profile';
import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: ROUTES.BASE,
    element: <Layout />,
    children: [
      {
        path: ROUTES.BASE,
        element: <HomePage />,
      },
      {
        path: ROUTES.FEED,
        element: (
          <PrivateRoute>
            <FeedPage />
          </PrivateRoute>
        ),
      },
      {
        path: ROUTES.PROFILE_PATTERN,
        element: (
          <PrivateRoute>
            <ProfilePage />
          </PrivateRoute>
        ),
      },
      {
        path: ROUTES.USER_PROFILE_PATTERN,
        element: (
          <PrivateRoute>
            <UserProfilePage />
          </PrivateRoute>
        ),
      },
      {
        path: ROUTES.POST_DETAILS_PATTERN,
        element: (
          <PrivateRoute>
            <PostDetailsPage />
          </PrivateRoute>
        ),
      },
    ],
  },

  {
    path: ROUTES.LOGIN,
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: ROUTES.REGISTER,
    element: (
      <PublicRoute>
        <RegisterPage />
      </PublicRoute>
    ),
  },
]);
