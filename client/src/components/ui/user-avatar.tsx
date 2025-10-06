import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ROUTES } from '@/lib/constants/routes';
import { useUserStore } from '@/lib/store/user-store';
import { getInitialsFromUsername } from '@/lib/utils/getInitials';
import { authService } from '@/services/auth-service';
import { useNavigate } from 'react-router';

export const UserAvatar = () => {
  const { user, clearUser } = useUserStore();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = async () => {
    await authService.logout();
    clearUser();
  };

  const goToProfile = () => {
    navigate(`${ROUTES.PROFILE_DYNAMIC(user.id)}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar className="w-10 h-10 cursor-pointer">
          {user.photoURL ? (
            <AvatarImage src={user.photoURL} alt={user.username!} />
          ) : (
            <AvatarFallback>
              {getInitialsFromUsername(user.username!)}
            </AvatarFallback>
          )}
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={goToProfile}>Profile</DropdownMenuItem>
        <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
