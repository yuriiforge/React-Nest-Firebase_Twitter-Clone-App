import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useUserStore } from '@/lib/store/user-store';
import { getInitialsFromUsername } from '@/lib/utils/getInitials';
import { authService } from '@/services/auth-service';

export const UserAvatar = () => {
  const { user, clearUser } = useUserStore();

  if (!user) return null;

  const handleLogout = async () => {
    await authService.logout();
    clearUser();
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
        <DropdownMenuItem onClick={() => alert('Go to Profile')}>
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
