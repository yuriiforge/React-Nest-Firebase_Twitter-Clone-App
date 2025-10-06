import { ROUTES } from '@/lib/constants/routes';
import { useUserStore } from '@/lib/store/user-store';
import type { PropsWithChildren } from 'react';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }: PropsWithChildren) => {
  const { user } = useUserStore();

  if (!user) {
    return <Navigate to={ROUTES.BASE} replace />;
  }

  return children;
};

export default PrivateRoute;
