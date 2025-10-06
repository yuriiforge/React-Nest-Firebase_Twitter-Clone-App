import { ROUTES } from '@/lib/constants/routes';
import { useUserStore } from '@/lib/store/user-store';
import type { PropsWithChildren } from 'react';
import { Navigate } from 'react-router';

const PublicRoute = ({ children }: PropsWithChildren) => {
  const { user } = useUserStore();

  if (user) return <Navigate to={ROUTES.FEED} replace />;
  return children;
};

export default PublicRoute;
