import { ROUTES } from '@/lib/constants/routes';
import { useUserStore } from '@/lib/store/user-store';
import type { PropsWithChildren } from 'react';
import { Navigate } from 'react-router';
import EmailVerificationBanner from './auth/email-verification-banner';

const PrivateRoute = ({ children }: PropsWithChildren) => {
  const { user, setUser } = useUserStore();

  if (!user) {
    return <Navigate to={ROUTES.BASE} replace />;
  }

  const handleVerified = () => {
    setUser({ ...user, emailVerified: true });
  };

  return (
    <>
      {user && !user.emailVerified && (
        <EmailVerificationBanner onVerified={handleVerified} />
      )}
      {children}
    </>
  );
};

export default PrivateRoute;
