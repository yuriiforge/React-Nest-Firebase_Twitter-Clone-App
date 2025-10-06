import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { useUserStore } from '@/lib/store/user-store';
import { authService } from '@/services/auth-service';
import { ROUTES } from '@/lib/constants/routes';
import { FcGoogle } from 'react-icons/fc';

const CustomSignupOptions = () => {
  const navigate = useNavigate();
  const { setUser } = useUserStore();
  const onGoogleAuth = async () => {
    try {
      const user = await authService.loginWithGoogle();
      console.log('Logged in user:', user);
      setUser(user);
      navigate(ROUTES.FEED);
    } catch (error) {
      console.error('Google auth failed:', error);
    }
  };

  return (
    <div>
      <Button
        type="button"
        variant="outline"
        className="w-full flex items-center justify-center gap-2 bg-gray-600 border-gray-700 text-white hover:bg-gray-700"
        onClick={onGoogleAuth}
      >
        <FcGoogle className="h-5 w-5" />
        Sign up with Google
      </Button>
    </div>
  );
};

export default CustomSignupOptions;
