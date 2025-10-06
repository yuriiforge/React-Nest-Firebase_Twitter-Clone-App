import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useUserStore } from '@/lib/store/user-store';
import { UserAvatar } from '../ui/user-avatar';

const Header = () => {
  const { user } = useUserStore();

  return (
    <header className="w-full bg-gray-700  text-blue-900 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo / Brand */}
        <Link to={ROUTES.BASE} className="flex items-center gap-2">
          <span className="text-2xl font-bold text-blue-400 tracking-wide">
            MyApp
          </span>
          <span className="text-gray-400 text-sm">beta</span>
        </Link>

        {/* Navigation */}
        {user && (
          <nav className="hidden md:flex items-center gap-8 text-gray-300">
            <Link
              to={ROUTES.FEED}
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Feed
            </Link>
            <Link
              to={ROUTES.FEED}
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Add New Post
            </Link>
          </nav>
        )}

        {user ? (
          <UserAvatar />
        ) : (
          <div className="flex gap-3">
            <Link to={ROUTES.LOGIN}>
              <Button variant="secondary" className="h-9 px-4">
                Log In
              </Button>
            </Link>
            <Link to={ROUTES.REGISTER}>
              <Button className="bg-blue-500 hover:bg-blue-600 h-9 px-4">
                Sign Up
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
