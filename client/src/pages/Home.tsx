import EmailVerificationBanner from '@/components/auth/email-verification-banner';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useUserStore } from '@/lib/store/user-store';
import { Link } from 'react-router';

const HomePage = () => {
  const { user, setUser } = useUserStore();

  const handleVerified = () => {
    // Update the user in the store to mark email as verified
    if (user) {
      setUser({ ...user, emailVerified: true });
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center gap-4 bg-gray-900 text-white px-4">
      <h1 className="text-5xl font-bold mb-4 text-center">
        Welcome to <span className="text-blue-400">My App</span>
      </h1>
      <p className="text-center text-lg mb-12">
        Sign in to get the latest feed and start connecting!
      </p>

      {user && !user.emailVerified && (
        <EmailVerificationBanner onVerified={handleVerified} />
      )}

      {user ? (
        <div className="flex gap-4">
          <Link to={ROUTES.FEED}>
            <Button
              variant="default"
              className="bg-blue-400 hover:bg-blue-600 w-40 h-12"
            >
              Go To Feed
            </Button>
          </Link>
          <Link to={ROUTES.PROFILE_PATTERN}>
            <Button variant="secondary" className="w-40 h-12">
              Your Profile
            </Button>
          </Link>
        </div>
      ) : (
        <div className="flex gap-4">
          <Link to={ROUTES.REGISTER}>
            <Button
              variant="default"
              className="bg-blue-400 hover:bg-blue-600 w-40 h-12"
            >
              Register
            </Button>
          </Link>
          <Link to={ROUTES.LOGIN}>
            <Button variant="secondary" className="w-40 h-12">
              Log In
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default HomePage;
